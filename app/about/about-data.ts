import type { Locale } from "../data/agri-catalog";

export interface StoryMilestone {
  id: string;
  era: string;
  tabLabel: string;
  title: string;
  paragraphs: string[];
}

export interface BoardMember {
  name: string;
  role: string;
  initials: string;
}

export interface InnovationCard {
  title: string;
  desc: string;
  metric: string;
}

export interface TechPlatform {
  id: string;
  tab: string;
  title: string;
  paragraphs: string[];
  badge: string;
}

export interface FacilityItem {
  id: string;
  tab: string;
  location: string;
  name: string;
  bullets: string[];
}

export interface AboutPageCopy {
  heroTitle: string;
  heroSubtitle: string;
  storyEyebrow: string;
  milestones: StoryMilestone[];
  boardEyebrow: string;
  commissionersTitle: string;
  directorsTitle: string;
  commissioners: BoardMember[];
  directors: BoardMember[];
  innovationEyebrow: string;
  innovationTitle: string;
  innovationSubtitle: string;
  innovations: InnovationCard[];
  techEyebrow: string;
  techTitle: string;
  techSubtitle: string;
  platforms: TechPlatform[];
  facilitiesEyebrow: string;
  facilitiesTitle: string;
  facilities: FacilityItem[];
}

export const ABOUT_COPY: Record<Locale, AboutPageCopy> = {
  EN: {
    heroTitle: "About Us",
    heroSubtitle:
      "High Quality Indonesian Natural Resources — Connecting verified origins with global B2B industries.",
    storyEyebrow: "OUR STORY",
    milestones: [
      {
        id: "origins",
        era: "ORIGINS",
        tabLabel: "Origins",
        title: "A Legacy of Unlocking Indonesian Nature",
        paragraphs: [
          "Founded to bridge Indonesia's richest agricultural and forestry regions with international B2B buyers, AGRI built its foundation on transparent sourcing and consistent export quality.",
          "From Sulawesi patchouli fields to Javanese coconut shell kilns and legal teak plantations, every partnership is rooted in long-term reliability.",
        ],
      },
      {
        id: "sourcing",
        era: "1,500+ PARTNERS",
        tabLabel: "Direct Sourcing",
        title: "Empowering 1,500+ Indonesian Farmers & Artisans",
        paragraphs: [
          "By working directly with farmer cooperatives and local distillers across Sulawesi, Sumatera, and Java, we eliminate opaque middlemen and preserve botanical purity from harvest.",
          "Our field agronomists provide standardized drying, sorting, and moisture-control training at origin.",
        ],
      },
      {
        id: "lab-qc",
        era: "COA & GC-MS",
        tabLabel: "Lab & QC",
        title: "Strict Laboratory Verification on Every Batch",
        paragraphs: [
          "Every shipment of Coconut Charcoal Briquettes, Patchouli Oil, and Clove Oil undergoes proximate analysis or GC-MS testing before leaving our warehouse.",
          "Buyers receive batch-specific COA, MSDS, Phytosanitary, and SVLK legality documentation.",
        ],
      },
      {
        id: "global",
        era: "GLOBAL EXPORT",
        tabLabel: "Global Logistics",
        title: "Seamless FCL & LCL Delivery Worldwide",
        paragraphs: [
          "Operating through Indonesia's primary export gateways—Tanjung Emas, Tanjung Perak, and Tanjung Priok—AGRI supports FOB, CIF, CFR, and EXW terms.",
          "Dedicated 20ft FCL and 40ft HQ container planning ensures predictable lead times for global procurement teams.",
        ],
      },
    ],
    boardEyebrow: "MEET THE BOARD",
    commissionersTitle: "Board of Commissioners",
    directorsTitle: "Board of Directors",
    commissioners: [
      { name: "Hendra Wijaya", role: "President Commissioner", initials: "HW" },
      { name: "Siti Rahmawati", role: "Commissioner", initials: "SR" },
      { name: "Budi Santoso", role: "Commissioner", initials: "BS" },
      { name: "Arif Pratama", role: "Independent Commissioner", initials: "AP" },
      { name: "Ratna Kusuma", role: "Commissioner", initials: "RK" },
    ],
    directors: [
      { name: "Darmawan Putra", role: "President Director", initials: "DP" },
      { name: "Nadia Lestari", role: "Director of Export & Sales", initials: "NL" },
      { name: "Reza Mahendra", role: "Director of Supply Chain", initials: "RM" },
      { name: "Clarissa Tan", role: "Director of Quality & Lab", initials: "CT" },
    ],
    innovationEyebrow: "RESEARCH & INNOVATION",
    innovationTitle: "Inspiring Solutions through Nature",
    innovationSubtitle:
      "Combining Indonesian botanical heritage with modern laboratory verification and export-grade processing.",
    innovations: [
      {
        title: "Advanced Lab Verification",
        desc: "Every essential oil and briquette batch is screened via GC-MS and proximate testing for iron-free clarity and low ash (< 2.2%).",
        metric: "100% COA Verified",
      },
      {
        title: "Precision Processing",
        desc: "Stainless-steel steam distillation and controlled kiln-drying preserve natural active compounds like Patchouli Alcohol (30%–34%+).",
        metric: "30%–34%+ PA",
      },
      {
        title: "Collaborative Sourcing",
        desc: "Direct partnerships with 1,500+ farmers and SVLK-certified mills ensure full chain-of-custody traceability.",
        metric: "1,500+ Partners",
      },
    ],
    techEyebrow: "CORE TECHNOLOGY PLATFORMS",
    techTitle: "The Technologies that Bring Nature to Life",
    techSubtitle:
      "Driven by precision, purity, and sustainability, our processing standards transform raw Indonesian harvests into export-ready commodities.",
    platforms: [
      {
        id: "distillation",
        tab: "Steam Distillation",
        title: "Precision in Every Drop",
        paragraphs: [
          "Our Patchouli and Clove Oil units utilize food-grade stainless-steel steam distillation vessels, preventing iron contamination and preserving golden-amber clarity.",
          "Controlled condensation temperatures maximize Patchouli Alcohol (30%–34%+) and Total Eugenol (78%–88%+) yields without chemical solvents.",
        ],
        badge: "Iron-Free SS Units",
      },
      {
        id: "proximate",
        tab: "GC-MS & Proximate Lab",
        title: "Verified Analytical Transparency",
        paragraphs: [
          "Before any container is sealed, samples undergo GC-MS chromatography for essential oils and proximate calorific testing for coconut charcoal briquettes.",
          "Every commercial invoice is backed by a batch-matched Certificate of Analysis (COA) and Material Safety Data Sheet (MSDS).",
        ],
        badge: "> 7,200 kcal/kg",
      },
      {
        id: "kiln",
        tab: "Kiln-Dry & Briquetting",
        title: "Consistent Moisture & Density",
        paragraphs: [
          "Our coconut shell charcoal is carbonized, finely milled, and extruded into Cube, Hexagonal, and Finger grades with < 5% moisture and white/light-grey ash.",
          "Timber products undergo precision kiln drying (KD 10%–12%) to prevent warping across varying international climates.",
        ],
        badge: "KD 10%–12% MC",
      },
      {
        id: "svlk",
        tab: "SVLK Traceability",
        title: "100% Legal Timber Compliance",
        paragraphs: [
          "All Teak, Mahogany, and tropical hardwood exports strictly adhere to Indonesia's SVLK (Sistem Verifikasi Legalitas Kayu) and FLEGT/V-Legal frameworks.",
          "Digital lot tracking links finished decking, flooring, and sawn timber back to verified legal concessions.",
        ],
        badge: "SVLK / FLEGT",
      },
    ],
    facilitiesEyebrow: "OUR PRODUCTION FACILITIES",
    facilitiesTitle: "Advanced Capabilities Across Our Production Facilities",
    facilities: [
      {
        id: "briquette-plant",
        tab: "Briquettes · East Java",
        location: "Surabaya & Pasuruan, East Java",
        name: "Coconut Charcoal Briquette Plant",
        bullets: [
          "Shisha/Hookah (Cube, Hexagonal, Finger) & BBQ Grade production",
          "Ash content < 2.2%, Fixed Carbon > 80%, > 7,200 kcal/kg",
          "Custom OEM/ODM packaging (Inner Plastic, Inner Box, Master Carton)",
          "Direct container loading via Tanjung Perak (IDSUB)",
        ],
      },
      {
        id: "distillery",
        tab: "Essential Oils · Sulawesi",
        location: "Central Sulawesi & Sumatera",
        name: "Botanical Steam Distillery",
        bullets: [
          "100% Pure Steam-Distilled Pogostemon cablin & Syzygium aromaticum",
          "Stainless-steel distillation for iron-free golden clarity",
          "25 kg, 50 kg, 200 kg HDPE & Galvanized Steel export drums",
          "GC-MS batch profiling with COA & MSDS included",
        ],
      },
      {
        id: "timber-mill",
        tab: "Teak & Timber · Central Java",
        location: "Semarang & Jepara, Central Java",
        name: "SVLK Timber & Teak Processing Mill",
        bullets: [
          "Teak, Mahogany & legal hardwoods (Logs, RST, Decking, Flooring)",
          "Precision Kiln-Dried (10%–12% MC) & Grade A/B/C sorting",
          "Sun/Oven-dried Whole Teak Leaves (Grade A > 35 cm, < 10% MC)",
          "Full SVLK & Phytosanitary export clearance via Tanjung Emas (IDSRG)",
        ],
      },
      {
        id: "export-hub",
        tab: "Export Hub · Jakarta",
        location: "Tanjung Priok, Jakarta",
        name: "Consolidated Export & QC Hub",
        bullets: [
          "20ft FCL & 40ft HQ container consolidation and stuffing",
          "FOB, CIF, CFR & EXW international trade term support",
          "24-hour B2B RFQ response & global courier sample dispatch",
          "Complete COO, Bill of Lading & customs documentation desk",
        ],
      },
    ],
  },

  ID: {
    heroTitle: "Tentang Kami",
    heroSubtitle:
      "Sumber Daya Alam Indonesia Berkualitas Tinggi — Menghubungkan asal terverifikasi ke industri B2B global.",
    storyEyebrow: "KISAH KAMI",
    milestones: [
      {
        id: "origins",
        era: "AWAL MULA",
        tabLabel: "Awal Mula",
        title: "Warisan Mengoptimalkan Alam Indonesia",
        paragraphs: [
          "Didirikan untuk menjembatani sentra pertanian dan kehutanan terbaik Indonesia dengan pembeli B2B internasional, AGRI membangun fondasi di atas transparansi dan kualitas ekspor yang konsisten.",
          "Dari ladang nilam Sulawesi hingga sentra briket kelapa dan kayu jati legal di Jawa, setiap kemitraan dirancang untuk keandalan jangka panjang.",
        ],
      },
      {
        id: "sourcing",
        era: "1.500+ MITRA",
        tabLabel: "Pengadaan Langsung",
        title: "Memberdayakan 1.500+ Petani & Pengrajin Indonesia",
        paragraphs: [
          "Dengan bermitra langsung bersama koperasi petani dan penyuling lokal di Sulawesi, Sumatera, dan Jawa, kami menjaga kemurnian botani sejak panen.",
          "Tim agronomi kami mendampingi proses pengeringan, sortasi, dan kontrol kadar air sesuai standar ekspor.",
        ],
      },
      {
        id: "lab-qc",
        era: "COA & GC-MS",
        tabLabel: "Uji Lab & QC",
        title: "Verifikasi Laboratorium Ketat di Setiap Batch",
        paragraphs: [
          "Setiap pengiriman Briket Kelapa, Minyak Nilam, dan Minyak Cengkeh melalui uji proksimat maupun GC-MS sebelum meninggalkan gudang.",
          "Pembeli menerima dokumen COA, MSDS, Fitosanitari, dan legalitas SVLK sesuai nomor batch.",
        ],
      },
      {
        id: "global",
        era: "EKSPOR GLOBAL",
        tabLabel: "Logistik Global",
        title: "Pengiriman FCL & LCL ke Seluruh Dunia",
        paragraphs: [
          "Beroperasi melalui pelabuhan utama Tanjung Emas, Tanjung Perak, dan Tanjung Priok, AGRI melayani skema FOB, CIF, CFR, hingga EXW.",
          "Perencanaan muatan kontainer 20ft FCL dan 40ft HQ memastikan jadwal pasok yang terukur bagi buyer internasional.",
        ],
      },
    ],
    boardEyebrow: "JAJARAN PIMPINAN",
    commissionersTitle: "Dewan Komisaris",
    directorsTitle: "Direksi",
    commissioners: [
      { name: "Hendra Wijaya", role: "Komisaris Utama", initials: "HW" },
      { name: "Siti Rahmawati", role: "Komisaris", initials: "SR" },
      { name: "Budi Santoso", role: "Komisaris", initials: "BS" },
      { name: "Arif Pratama", role: "Komisaris Independen", initials: "AP" },
      { name: "Ratna Kusuma", role: "Komisaris", initials: "RK" },
    ],
    directors: [
      { name: "Darmawan Putra", role: "Direktur Utama", initials: "DP" },
      { name: "Nadia Lestari", role: "Direktur Ekspor & Penjualan", initials: "NL" },
      { name: "Reza Mahendra", role: "Direktur Rantai Pasok", initials: "RM" },
      { name: "Clarissa Tan", role: "Direktur Kualitas & Lab", initials: "CT" },
    ],
    innovationEyebrow: "RISET & INOVASI",
    innovationTitle: "Solusi Terinspirasi dari Alam",
    innovationSubtitle:
      "Memadukan kekayaan botani Indonesia dengan verifikasi laboratorium modern dan pengolahan standar ekspor.",
    innovations: [
      {
        title: "Verifikasi Lab Lanjutan",
        desc: "Setiap batch minyak atsiri dan briket diuji GC-MS dan proksimat untuk menjamin kemurnian bebas besi dan kadar abu rendah (< 2,2%).",
        metric: "100% Teruji COA",
      },
      {
        title: "Pengolahan Presisi",
        desc: "Penyulingan uap stainless steel dan pengeringan oven menjaga senyawa aktif alami seperti Patchouli Alcohol (30%–34%+).",
        metric: "30%–34%+ PA",
      },
      {
        title: "Kemitraan Kolaboratif",
        desc: "Kemitraan langsung dengan 1.500+ petani dan pabrik bersertifikat SVLK menjamin ketertelusuran penuh.",
        metric: "1.500+ Mitra",
      },
    ],
    techEyebrow: "PLATFORM TEKNOLOGI INTI",
    techTitle: "Teknologi yang Menghidupkan Potensi Alam",
    techSubtitle:
      "Didukung presisi, kemurnian, dan keberlanjutan, standar pemrosesan kami mengubah hasil panen Indonesia menjadi komoditas siap ekspor.",
    platforms: [
      {
        id: "distillation",
        tab: "Penyulingan Uap",
        title: "Presisi di Setiap Tetes",
        paragraphs: [
          "Unit penyulingan Minyak Nilam dan Cengkeh kami menggunakan ketel stainless steel standar pangan untuk mencegah kontaminasi besi.",
          "Kontrol suhu kondensasi memaksimalkan kadar Patchouli Alcohol (30%–34%+) dan Eugenol (78%–88%+) tanpa pelarut kimia.",
        ],
        badge: "Ketel Stainless Steel",
      },
      {
        id: "proximate",
        tab: "Lab GC-MS & Proksimat",
        title: "Transparansi Analitik Teruji",
        paragraphs: [
          "Sebelum kontainer disegel, sampel menjalani kromatografi GC-MS untuk minyak atsiri dan uji kalori proksimat untuk briket kelapa.",
          "Setiap pengiriman dilengkapi Certificate of Analysis (COA) dan Material Safety Data Sheet (MSDS) per batch.",
        ],
        badge: "> 7.200 kcal/kg",
      },
      {
        id: "kiln",
        tab: "Kiln-Dry & Briket",
        title: "Kadar Air & Densitas Konsisten",
        paragraphs: [
          "Arang tempurung kelapa dicetak menjadi varian Cube, Hexagonal, dan Finger dengan kadar air < 5% serta abu putih/terang.",
          "Produk kayu dikeringkan dalam oven kiln (KD 10%–12%) agar stabil di berbagai iklim negara tujuan.",
        ],
        badge: "KD 10%–12% MC",
      },
      {
        id: "svlk",
        tab: "Legalitas SVLK",
        title: "100% Kepatuhan Kayu Legal",
        paragraphs: [
          "Seluruh ekspor kayu Jati, Mahoni, dan kayu tropis mematuhi sistem SVLK dan FLEGT/V-Legal Indonesia.",
          "Pelacakan lot digital menghubungkan produk akhir kembali ke sumber legal yang terverifikasi.",
        ],
        badge: "SVLK / FLEGT",
      },
    ],
    facilitiesEyebrow: "FASILITAS PRODUKSI KAMI",
    facilitiesTitle: "Kapabilitas Unggul di Seluruh Fasilitas Produksi",
    facilities: [
      {
        id: "briquette-plant",
        tab: "Briket · Jawa Timur",
        location: "Surabaya & Pasuruan, Jawa Timur",
        name: "Pabrik Briket Arang Kelapa",
        bullets: [
          "Produksi Grade Shisha (Cube, Hexagonal, Finger) & BBQ",
          "Kadar abu < 2,2%, Karbon Tetap > 80%, > 7.200 kcal/kg",
          "Layanan kemasan OEM/ODM (Inner Plastic, Inner Box, Master Carton)",
          "Pemuatan langsung via Tanjung Perak (IDSUB)",
        ],
      },
      {
        id: "distillery",
        tab: "Minyak Atsiri · Sulawesi",
        location: "Sulawesi Tengah & Sumatera",
        name: "Penyulingan Uap Botani",
        bullets: [
          "100% Murni Suling Uap Pogostemon cablin & Syzygium aromaticum",
          "Ketel stainless steel bebas logam besi",
          "Kemasan drum ekspor HDPE & Baja Galvanis 25, 50, 200 kg",
          "Laporan GC-MS, COA & MSDS per batch",
        ],
      },
      {
        id: "timber-mill",
        tab: "Jati & Kayu · Jawa Tengah",
        location: "Semarang & Jepara, Jawa Tengah",
        name: "Pengolahan Kayu & Daun Jati SVLK",
        bullets: [
          "Jati, Mahoni & kayu tropis legal (Logs, RST, Decking, Flooring)",
          "Kiln-Dried presisi (10%–12% MC) & sortasi Grade A/B/C",
          "Daun Jati Utuh Kering (Grade A > 35 cm, kadar air < 10%)",
          "Izin ekspor SVLK & Fitosanitari via Tanjung Emas (IDSRG)",
        ],
      },
      {
        id: "export-hub",
        tab: "Hub Ekspor · Jakarta",
        location: "Tanjung Priok, Jakarta",
        name: "Pusat Konsolidasi & QC Ekspor",
        bullets: [
          "Konsolidasi kontainer 20ft FCL & 40ft HQ",
          "Dukungan termin FOB, CIF, CFR & EXW",
          "Respon RFQ B2B 24 jam & pengiriman sampel global",
          "Pengurusan lengkap COO, Bill of Lading & kepabeanan",
        ],
      },
    ],
  },

};
