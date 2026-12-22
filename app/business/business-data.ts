import type { Locale } from "../data/agri-catalog";

export interface BusinessCopy {
  heroTitle: string;
  heroSubtitle: string;
  subTabs: string[];
  industriesEyebrow: string;
  industriesTitle: string;
  industriesDesc: string;
  industries: {
    title: string;
    desc: string;
    wide?: boolean;
  }[];
  scienceEyebrow: string;
  scienceTitle: string;
  scienceDesc: string;
  scienceList: string[];
  highlightedEyebrow: string;
  highlightedTitle: string;
  highlighted: {
    id: string;
    tab: string;
    title: string;
    desc: string;
    hsCode: string;
    packaging: string;
    specs: string[];
  }[];
  creationsEyebrow: string;
  creationsTitle: string;
  creations: {
    id: string;
    name: string;
    sub: string;
  }[];
  viewAllLabel: string;
  connectEyebrow: string;
  connectTitle: string;
  form: {
    name: string;
    company: string;
    email: string;
    commodity: string;
    message: string;
    submit: string;
    sentTitle: string;
    sentDesc: string;
  };
}

export const BUSINESS_COPY: Record<Locale, BusinessCopy> = {
  EN: {
    heroTitle: "Our Business",
    heroSubtitle:
      "Direct Indonesian sourcing, precision processing, and global B2B export across 5 core natural resource categories.",
    subTabs: [
      "Coconut Charcoal Briquettes",
      "Essential Oils (Patchouli & Clove)",
      "Dried Teak Leaves",
      "SVLK Timber & Wood",
    ],
    industriesEyebrow: "INDUSTRIES WE SERVE",
    industriesTitle: "From Nature to Limitless Creation",
    industriesDesc:
      "Our export-grade Indonesian commodities power global manufacturers in fine fragrance, commercial hospitality, eco-packaging, and architectural millwork.",
    industries: [
      {
        title: "Perfumery & Cosmetics",
        desc: "100% pure steam-distilled Patchouli Oil (30%–34%+ PA) and Clove Oil fractions for global fragrance houses.",
        wide: true,
      },
      {
        title: "Shisha & Commercial BBQ",
        desc: "Smokeless coconut shell briquettes with < 2.2% white ash and > 7,200 kcal/kg.",
      },
      {
        title: "Flavor & Oral Care",
        desc: "High-eugenol Clove Bud, Stem, and Leaf oils (78%–88%+) for F&B and pharma.",
      },
      {
        title: "Eco Food Packaging",
        desc: "Mold-free whole Dried Teak Leaves (> 35 cm) for sustainable wrapping.",
      },
      {
        title: "Architecture & Furniture",
        desc: "SVLK-certified kiln-dried Teak and Mahogany (KD 10%–12%).",
      },
      {
        title: "Global Bulk & OEM Supply",
        desc: "20ft FCL & 40ft HQ container readiness with custom OEM/ODM private-label packaging.",
        wide: true,
      },
    ],
    scienceEyebrow: "NATURE, REFINED BY SCIENCE",
    scienceTitle: "Nature, Refined by Science",
    scienceDesc:
      "Every harvest is processed under strict quality control and verified in independent laboratories so international buyers receive consistent specifications on every container.",
    scienceList: [
      "Coconut Charcoal Briquettes — Ash < 2.2%, Fixed Carbon > 80%",
      "Patchouli Oil — PA 30%–34%+, Iron-Free Stainless Steel Distilled",
      "Clove Oil — Total Eugenol 78%–88%+ (Bud, Stem & Leaf)",
      "Dried Teak Leaves — Grade A > 35 cm, Moisture < 10%",
      "Timber & Wood Products — Kiln Dried 10%–12%, 100% SVLK Legal",
    ],
    highlightedEyebrow: "OUR EXPORT COMMODITIES",
    highlightedTitle: "Some of Our Highlighted Products",
    highlighted: [
      {
        id: "briquettes",
        tab: "Briquettes",
        title: "Coconut Charcoal Briquette Collection",
        desc: "Engineered from 100% mature Indonesian coconut shells for clean ignition, zero odor, and long-lasting heat.",
        hsCode: "HS 4402.90",
        packaging: "Inner Plastic + Inner Box + 10 kg Master Carton (OEM/ODM)",
        specs: [
          "Variants: Shisha/Hookah (Cube, Hexagonal, Finger) & BBQ Grade",
          "Ash Content: < 2.2% (White / Light Grey Ash)",
          "Moisture Content: < 5.0%",
          "Fixed Carbon: > 80.0%",
          "Calorific Value: > 7,200 kcal/kg",
          "Burning Time: 2.0 – 2.5 hours",
        ],
      },
      {
        id: "patchouli",
        tab: "Patchouli Oil",
        title: "Pure Patchouli Oil (Pogostemon cablin)",
        desc: "Originating from Sulawesi, Sumatera, and Java, steam-distilled in stainless-steel vessels for iron-free clarity.",
        hsCode: "HS 3301.29",
        packaging: "25 / 50 / 200 kg HDPE or Galvanized Drum · Aluminum Sample",
        specs: [
          "Patchouli Alcohol (PA): 30% – 34%+",
          "Distillation: 100% Pure Steam-Distilled (Iron-Free)",
          "Appearance: Clear Golden to Dark Brown",
          "Refractive Index: 1.507 – 1.515",
          "Specific Gravity: 0.950 – 0.975",
          "Documentation: Batch GC-MS, COA & MSDS",
        ],
      },
      {
        id: "clove",
        tab: "Clove Oil",
        title: "Clove Oil (Syzygium aromaticum)",
        desc: "Available in Bud, Stem, and Leaf fractions (Crude & Rectified) with verified high-eugenol profiles.",
        hsCode: "HS 3301.29",
        packaging: "25 kg / 200 kg Export Standard Steel Drum",
        specs: [
          "Variants: Clove Bud Oil, Clove Stem Oil, Clove Leaf Oil",
          "Total Eugenol Content: 78% – 88%+",
          "Solubility in Ethanol: 1:2 in 70% EtOH",
          "Specific Gravity: 1.038 – 1.060",
          "Grade: Crude & Rectified Export Standard",
        ],
      },
      {
        id: "timber",
        tab: "Teak & Timber",
        title: "Dried Teak Leaves & SVLK Timber",
        desc: "Sustainable whole teak leaves for eco-packaging alongside SVLK-verified Indonesian hardwoods.",
        hsCode: "HS 4407.29",
        packaging: "Pressed Bales / Moisture-Barrier Boxes / Strapped Pallets",
        specs: [
          "Teak Leaves Grade A: > 35 cm Whole Leaf (< 10% Moisture)",
          "Teak Leaves Grade B: 25 – 35 cm Whole Leaf (Mold-Free)",
          "Timber Species: Teak, Mahogany & Legal Tropical Hardwoods",
          "Formats: Logs, Sawn Timber (RST), Decking & Flooring",
          "Moisture: Kiln Dried (KD 10%–12%) or Air Dried · SVLK Verified",
        ],
      },
    ],
    creationsEyebrow: "INDONESIAN ORIGIN CATALOG",
    creationsTitle: "From Indonesia's Nature to Global Creations",
    creations: [
      { id: "briquettes", name: "Shisha Cube Briquettes", sub: "25/26mm · < 2.2% Ash" },
      { id: "briquettes", name: "BBQ Hexagonal Charcoal", sub: "> 7,200 kcal/kg" },
      { id: "patchouli", name: "Patchouli Oil", sub: "Pogostemon cablin · 34% PA" },
      { id: "clove", name: "Clove Bud Oil", sub: "Syzygium aromaticum" },
      { id: "clove", name: "Clove Stem & Leaf Oil", sub: "Eugenol 78%–88%+" },
      { id: "teak-leaves", name: "Dried Teak Leaves", sub: "Grade A > 35 cm Whole" },
      { id: "timber", name: "Kiln-Dried Teak (RST)", sub: "KD 10%–12% · SVLK" },
      { id: "timber", name: "Tropical Hardwood Decking", sub: "Teak & Mahogany" },
    ],
    viewAllLabel: "Open Digital Magazine Catalog →",
    connectEyebrow: "CONTACT US",
    connectTitle: "Connect With AGRI",
    form: {
      name: "Full Name *",
      company: "Company / Country *",
      email: "Corporate Email *",
      commodity: "Select Commodity",
      message: "Quantity (20ft/40ft), Incoterms (FOB/CIF) & Notes",
      submit: "Submit Inquiry",
      sentTitle: "Inquiry Received",
      sentDesc:
        "Our B2B Export Sales team will respond with pricing and COA/MSDS within 24 hours.",
    },
  },

  ID: {
    heroTitle: "Bisnis Kami",
    heroSubtitle:
      "Pengadaan langsung dari Indonesia, pengolahan presisi, dan ekspor B2B global untuk 5 komoditas unggulan.",
    subTabs: [
      "Briket Arang Kelapa",
      "Minyak Atsiri (Nilam & Cengkeh)",
      "Daun Jati Kering",
      "Kayu & Timber SVLK",
    ],
    industriesEyebrow: "INDUSTRI YANG KAMI LAYANI",
    industriesTitle: "Dari Alam Menuju Kreasi Tanpa Batas",
    industriesDesc:
      "Komoditas ekspor Indonesia kami mendukung industri parfum, shisha/BBQ, kemasan pangan ramah lingkungan, dan arsitektur global.",
    industries: [
      {
        title: "Parfum & Kosmetik",
        desc: "Minyak Nilam murni suling uap (30%–34%+ PA) dan fraksi Minyak Cengkeh untuk industri wewangian global.",
        wide: true,
      },
      {
        title: "Shisha & BBQ Komersial",
        desc: "Briket tempurung kelapa tanpa asap dengan abu putih < 2,2% dan > 7.200 kcal/kg.",
      },
      {
        title: "Perisa & Perawatan Mulut",
        desc: "Minyak Bunga, Gagang & Daun Cengkeh tinggi eugenol (78%–88%+).",
      },
      {
        title: "Kemasan Pangan Alami",
        desc: "Daun Jati Kering utuh bebas jamur (> 35 cm) untuk pembungkus ramah lingkungan.",
      },
      {
        title: "Arsitektur & Furnitur",
        desc: "Kayu Jati dan Mahoni kering oven bersertifikat SVLK (KD 10%–12%).",
      },
      {
        title: "Suplai Bulk & OEM Global",
        desc: "Kesiapan kontainer 20ft FCL & 40ft HQ dengan kemasan OEM/ODM kustom.",
        wide: true,
      },
    ],
    scienceEyebrow: "ALAM YANG DISEMPURNAKAN SAINS",
    scienceTitle: "Alam yang Disempurnakan Sains",
    scienceDesc:
      "Setiap hasil panen diproses di bawah kontrol kualitas ketat dan diuji di laboratorium untuk menjamin spesifikasi konsisten pada setiap kontainer.",
    scienceList: [
      "Briket Arang Kelapa — Kadar Abu < 2,2%, Karbon Tetap > 80%",
      "Minyak Nilam — PA 30%–34%+, Suling Stainless Steel Bebas Besi",
      "Minyak Cengkeh — Total Eugenol 78%–88%+ (Bunga, Gagang & Daun)",
      "Daun Jati Kering — Grade A > 35 cm, Kadar Air < 10%",
      "Produk Kayu & Timber — Kiln Dried 10%–12%, 100% Legal SVLK",
    ],
    highlightedEyebrow: "KOMODITAS EKSPOR KAMI",
    highlightedTitle: "Produk Unggulan Kami",
    highlighted: [
      {
        id: "briquettes",
        tab: "Briket Kelapa",
        title: "Koleksi Briket Arang Kelapa",
        desc: "Diproduksi dari 100% tempurung kelapa tua Indonesia untuk pembakaran bersih tanpa bau.",
        hsCode: "HS 4402.90",
        packaging: "Plastik Dalam + Inner Box + Master Carton 10 kg (OEM/ODM)",
        specs: [
          "Varian: Grade Shisha (Cube, Hexagonal, Finger) & Grade BBQ",
          "Kadar Abu: < 2,2% (Abu Putih / Terang)",
          "Kadar Air: < 5,0%",
          "Karbon Tetap: > 80,0%",
          "Nilai Kalori: > 7.200 kcal/kg",
          "Lama Bakar: 2,0 – 2,5 jam",
        ],
      },
      {
        id: "patchouli",
        tab: "Minyak Nilam",
        title: "Minyak Nilam Murni (Pogostemon cablin)",
        desc: "Berasal dari Sulawesi, Sumatera, dan Jawa, disuling uap dengan ketel stainless steel bebas besi.",
        hsCode: "HS 3301.29",
        packaging: "Drum HDPE / Baja Galvanis 25 / 50 / 200 kg · Botol Sampel",
        specs: [
          "Patchouli Alcohol (PA): 30% – 34%+",
          "Penyulingan: 100% Suling Uap (Bebas Besi)",
          "Tampilan: Kuning Keemasan hingga Cokelat Tua",
          "Indeks Bias: 1,507 – 1,515",
          "Berat Jenis: 0,950 – 0,975",
          "Dokumen: GC-MS Batch, COA & MSDS",
        ],
      },
      {
        id: "clove",
        tab: "Minyak Cengkeh",
        title: "Minyak Cengkeh (Syzygium aromaticum)",
        desc: "Tersedia dalam fraksi Bunga, Gagang, dan Daun (Crude & Rectified) berkadar eugenol tinggi.",
        hsCode: "HS 3301.29",
        packaging: "Drum Baja Standar Ekspor 25 kg / 200 kg",
        specs: [
          "Varian: Clove Bud Oil, Clove Stem Oil, Clove Leaf Oil",
          "Total Eugenol: 78% – 88%+",
          "Kelarutan Etanol: 1:2 dalam EtOH 70%",
          "Berat Jenis: 1,038 – 1,060",
          "Mutu: Standar Ekspor Crude & Rectified",
        ],
      },
      {
        id: "timber",
        tab: "Jati & Timber",
        title: "Daun Jati Kering & Kayu SVLK",
        desc: "Daun jati utuh ramah lingkungan serta kayu keras legal Indonesia bersertifikat SVLK.",
        hsCode: "HS 4407.29",
        packaging: "Bal Pres / Master Box Anti-Lembap / Palet Ekspor",
        specs: [
          "Daun Jati Grade A: > 35 cm Utuh (Kadar Air < 10%)",
          "Daun Jati Grade B: 25 – 35 cm Utuh (Bebas Jamur)",
          "Jenis Kayu: Jati, Mahoni & Kayu Keras Tropis Legal",
          "Format: Logs, Sawn Timber (RST), Decking & Flooring",
          "Kadar Air: Kiln Dried (KD 10%–12%) · Terverifikasi SVLK",
        ],
      },
    ],
    creationsEyebrow: "KATALOG ASAL INDONESIA",
    creationsTitle: "Dari Alam Indonesia untuk Kreasi Global",
    creations: [
      { id: "briquettes", name: "Briket Kubus Shisha", sub: "25/26mm · Abu < 2,2%" },
      { id: "briquettes", name: "Briket BBQ Heksagonal", sub: "> 7.200 kcal/kg" },
      { id: "patchouli", name: "Minyak Nilam", sub: "Pogostemon cablin · 34% PA" },
      { id: "clove", name: "Clove Bud Oil", sub: "Syzygium aromaticum" },
      { id: "clove", name: "Clove Stem & Leaf Oil", sub: "Eugenol 78%–88%+" },
      { id: "teak-leaves", name: "Daun Jati Kering", sub: "Grade A > 35 cm Utuh" },
      { id: "timber", name: "Kayu Jati KD (RST)", sub: "KD 10%–12% · SVLK" },
      { id: "timber", name: "Decking Kayu Tropis", sub: "Jati & Mahoni" },
    ],
    viewAllLabel: "Buka Katalog Majalah Digital →",
    connectEyebrow: "HUBUNGI KAMI",
    connectTitle: "Terhubung dengan AGRI",
    form: {
      name: "Nama Lengkap *",
      company: "Perusahaan / Negara *",
      email: "Email Korporat *",
      commodity: "Pilih Komoditas",
      message: "Kuantitas (20ft/40ft), Incoterms (FOB/CIF) & Catatan",
      submit: "Kirim Permintaan",
      sentTitle: "Permintaan Diterima",
      sentDesc:
        "Tim Sales Ekspor B2B kami akan membalas beserta penawaran dan COA/MSDS dalam 24 jam.",
    },
  },

};
