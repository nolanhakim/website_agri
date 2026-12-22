import type { Locale } from "../../data/agri-catalog";

export type MenuKey = "about" | "business" | "career" | "contact";

export interface MegaMenuData {
  title: string;
  description: string;
  ctaLabel: string;
  ctaPage: number; // 0-based page index in LeafThrough
  learnMore: string;
  items: {
    label: string;
    page: number;
  }[];
}

export const MEGA_MENU_DATA: Record<Locale, Record<MenuKey, MegaMenuData>> = {
  EN: {
    about: {
      title: "About Us",
      description:
        "Learn about our journey, farmer network, and the export standards enabling our Indonesian natural resources.",
      ctaLabel: "Visit About Us Page",
      ctaPage: 2,
      learnMore: "Learn More",
      items: [
        { label: "Our Story & Heritage", page: 2 },
        { label: "Farmer & Artisan Network (1,500+)", page: 4 },
        { label: "Export Capacity in Numbers", page: 3 },
        { label: "Quality & Lab Verification (COA)", page: 4 },
        { label: "Sustainability & SVLK Legality", page: 9 },
      ],
    },
    business: {
      title: "Our Business",
      description:
        "Explore our 5 core Indonesian export commodities engineered for global perfumery, shisha, food, and architecture.",
      ctaLabel: "Explore All Commodities",
      ctaPage: 5,
      learnMore: "Learn More",
      items: [
        { label: "Coconut Charcoal Briquettes", page: 5 },
        { label: "Patchouli Oil (Pogostemon cablin)", page: 6 },
        { label: "Clove Oil (Syzygium aromaticum)", page: 7 },
        { label: "Dried Teak Leaves", page: 7 },
        { label: "SVLK Timber & Wood Products", page: 8 },
        { label: "Container Load Calculator", page: 10 },
      ],
    },
    career: {
      title: "Career & Partners",
      description:
        "Join our growing Indonesian natural resources export operations and regional sourcing network.",
      ctaLabel: "Explore Opportunities",
      ctaPage: 4,
      learnMore: "Learn More",
      items: [
        { label: "Export Operations & Logistics", page: 10 },
        { label: "Laboratory & Quality Control", page: 3 },
        { label: "Regional Sourcing Partnerships", page: 4 },
      ],
    },
    contact: {
      title: "Contact Us",
      description:
        "Reach our B2B Export Desk for FOB/CIF quotations, COA/MSDS documents, and laboratory samples.",
      ctaLabel: "Visit Export Desk",
      ctaPage: 11,
      learnMore: "Learn More",
      items: [
        { label: "Request for Quotation (RFQ)", page: 11 },
        { label: "Order a Lab-Tested Sample", page: 11 },
        { label: "Ports of Loading (IDSRG · IDSUB · IDTPP)", page: 9 },
        { label: "Export Compliance Hub", page: 9 },
      ],
    },
  },
  ID: {
    about: {
      title: "Tentang Kami",
      description:
        "Pelajari perjalanan kami, jaringan petani mitra, dan standar ekspor sumber daya alam Indonesia.",
      ctaLabel: "Buka Halaman Tentang Kami",
      ctaPage: 2,
      learnMore: "Selengkapnya",
      items: [
        { label: "Profil & Warisan AGRI", page: 2 },
        { label: "Jaringan Petani & Pengrajin (1.500+)", page: 4 },
        { label: "Kapasitas Ekspor dalam Angka", page: 3 },
        { label: "Verifikasi Kualitas & Lab (COA)", page: 4 },
        { label: "Keberlanjutan & Legalitas SVLK", page: 9 },
      ],
    },
    business: {
      title: "Bisnis Kami",
      description:
        "Jelajahi 5 komoditas unggulan ekspor Indonesia untuk industri parfum, shisha, pangan, dan arsitektur global.",
      ctaLabel: "Lihat Semua Komoditas",
      ctaPage: 5,
      learnMore: "Selengkapnya",
      items: [
        { label: "Briket Arang Tempurung Kelapa", page: 5 },
        { label: "Minyak Nilam (Pogostemon cablin)", page: 6 },
        { label: "Minyak Cengkeh (Syzygium aromaticum)", page: 7 },
        { label: "Daun Jati Kering", page: 7 },
        { label: "Kayu & Timber SVLK", page: 8 },
        { label: "Kalkulator Muatan Kontainer", page: 10 },
      ],
    },
    career: {
      title: "Karier & Kemitraan",
      description:
        "Bergabunglah dengan tim operasional ekspor dan jaringan kemitraan sumber daya alam kami di Indonesia.",
      ctaLabel: "Lihat Peluang",
      ctaPage: 4,
      learnMore: "Selengkapnya",
      items: [
        { label: "Operasional Ekspor & Logistik", page: 10 },
        { label: "Laboratorium & Quality Control", page: 3 },
        { label: "Kemitraan Pengadaan Regional", page: 4 },
      ],
    },
    contact: {
      title: "Hubungi Kami",
      description:
        "Hubungi Meja Ekspor B2B kami untuk penawaran FOB/CIF, dokumen COA/MSDS, dan permintaan sampel.",
      ctaLabel: "Buka Meja Ekspor",
      ctaPage: 11,
      learnMore: "Selengkapnya",
      items: [
        { label: "Ajukan Penawaran (RFQ)", page: 11 },
        { label: "Permintaan Sampel Uji Lab", page: 11 },
        { label: "Pelabuhan Muat (IDSRG · IDSUB · IDTPP)", page: 9 },
        { label: "Pusat Kepatuhan Ekspor", page: 9 },
      ],
    },
  },
};
