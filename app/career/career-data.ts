import type { Locale } from "../data/agri-catalog";

export interface CareerCopy {
  heroTitle: string;
  heroSubtitle: string;
  subTabs: { id: string; label: string }[];
  lifeEyebrow: string;
  lifeTitle: string;
  lifeParagraphs: string[];
  values: { title: string; desc: string }[];
  bannerBadge: string;
  bannerTitle: string;
  bannerDesc: string;
  bannerLinkLabel: string;
  bannerButtonLabel: string;
  rolesTitle: string;
  roles: {
    title: string;
    location: string;
    type: string;
    dept: string;
  }[];
  applyLabel: string;
  storiesEyebrow: string;
  storiesTitle: string;
  stories: {
    quote: string;
    body: string;
    name: string;
    role: string;
    initials: string;
  }[];
  milestonesEyebrow: string;
  milestonesTitle: string;
  milestonesSubtitle: string;
  milestones: {
    caption: string;
    tag: string;
    desc: string;
  }[];
}

export const CAREER_COPY: Record<Locale, CareerCopy> = {
  EN: {
    heroTitle: "Career",
    heroSubtitle:
      "Build a meaningful career connecting Indonesian natural resources with global B2B industries.",
    subTabs: [
      { id: "life-at-agri", label: "Life at AGRI" },
      { id: "values", label: "Values" },
      { id: "stories", label: "Stories of Impact" },
      { id: "open-roles", label: "Explore Open Roles" },
    ],
    lifeEyebrow: "LIFE AT AGRI",
    lifeTitle: "A Workplace that Inspires Better Tomorrow",
    lifeParagraphs: [
      "Our work is shaped by purpose. Every batch of Coconut Charcoal Briquettes, Patchouli Oil, Clove Oil, Dried Teak Leaves, and SVLK Timber starts with people who care deeply about botanical purity and transparent trade.",
      "Across our laboratories, regional sourcing hubs in Sulawesi, Sumatera, and Java, and our export desk in Jakarta, we foster an environment of curiosity, accountability, and shared growth.",
      "Here, field agronomists, lab analysts, and international trade specialists collaborate side by side to deliver Indonesian excellence worldwide.",
    ],
    values: [
      {
        title: "Driven by Curiosity",
        desc: "Continuously refining distillation, proximate testing, and sustainable packaging.",
      },
      {
        title: "Integrity in Every Batch",
        desc: "Transparent COA, MSDS, and SVLK documentation with zero compromise.",
      },
      {
        title: "Collaborative Action",
        desc: "Working hand-in-hand with 1,500+ Indonesian farmers and artisans.",
      },
      {
        title: "Rooted in Purpose",
        desc: "Empowering rural agricultural communities while serving global markets.",
      },
    ],
    bannerBadge: "CAREER",
    bannerTitle: "Shape Your Future with AGRI",
    bannerDesc:
      "We are building a resilient, export-ready ecosystem powered by science, integrity, and Indonesian talent. Discover how you can grow with our teams.",
    bannerLinkLabel: "Explore life at AGRI →",
    bannerButtonLabel: "View Open Positions",
    rolesTitle: "Open Positions at AGRI",
    roles: [
      {
        title: "International Export Sales Executive (EN / AR / ZH)",
        location: "Jakarta · Export Desk",
        type: "Full-Time",
        dept: "Commercial & RFQ",
      },
      {
        title: "GC-MS & Proximate Laboratory Analyst",
        location: "Surabaya · East Java",
        type: "Full-Time",
        dept: "Quality & Compliance",
      },
      {
        title: "SVLK & Timber Legality Specialist",
        location: "Semarang · Central Java",
        type: "Full-Time",
        dept: "Forestry & Compliance",
      },
      {
        title: "Regional Sourcing Agronomist",
        location: "Palu · Central Sulawesi",
        type: "Full-Time",
        dept: "Farmer Network",
      },
    ],
    applyLabel: "Apply via Email",
    storiesEyebrow: "STORIES FROM OUR PEOPLE",
    storiesTitle: "Stories from Our People",
    stories: [
      {
        quote:
          "“...quietly present, refined in purpose, impactful in everyday global trade...”",
        body: "At AGRI, I work directly with local patchouli distillers in Sulawesi and fragrance buyers in Europe. Seeing our stainless-steel distilled oil pass every GC-MS benchmark gives our whole team pride in Indonesian craftsmanship.",
        name: "Nadia Lestari",
        role: "Export & Sales Lead",
        initials: "NL",
      },
      {
        quote:
          "“...precision in the laboratory builds trust across every container...”",
        body: "Every COA we sign represents hours of proximate and moisture testing. Knowing our briquettes burn cleanly with under 2.2% ash makes every shipment a promise kept.",
        name: "Clarissa Tan",
        role: "Quality & Lab Director",
        initials: "CT",
      },
      {
        quote:
          "“...empowering 1,500+ farmers is the heart of our supply chain...”",
        body: "Working in the field means helping partner cooperatives adopt cleaner drying and sorting practices so their harvests command fair international value.",
        name: "Reza Mahendra",
        role: "Supply Chain Director",
        initials: "RM",
      },
    ],
    milestonesEyebrow: "CELEBRATING EVERY MILESTONE",
    milestonesTitle: "Celebrating Every Milestone",
    milestonesSubtitle:
      "Every harvest, laboratory accreditation, and international container departure is a shared achievement across our teams and farmer partners.",
    milestones: [
      {
        caption: "1,500+ Partner Farmers & Artisans Network",
        tag: "SOURCING MILESTONE",
        desc: "Direct cooperative partnerships across Sulawesi, Sumatera, and Java.",
      },
      {
        caption: "100% SVLK & COA Export Compliance",
        tag: "QUALITY MILESTONE",
        desc: "Zero-compromise verification across all 5 core Indonesian commodities.",
      },
      {
        caption: "Global FCL & HQ Container Operations",
        tag: "LOGISTICS MILESTONE",
        desc: "Seamless export dispatch from Tanjung Emas, Tanjung Perak, and Tanjung Priok.",
      },
    ],
  },

  ID: {
    heroTitle: "Karier",
    heroSubtitle:
      "Bangun karier bermakna yang menghubungkan sumber daya alam Indonesia dengan industri B2B global.",
    subTabs: [
      { id: "life-at-agri", label: "Kehidupan di AGRI" },
      { id: "values", label: "Nilai Kami" },
      { id: "stories", label: "Kisah Dampak" },
      { id: "open-roles", label: "Lowongan Terbuka" },
    ],
    lifeEyebrow: "KEHIDUPAN DI AGRI",
    lifeTitle: "Lingkungan Kerja yang Menginspirasi Masa Depan",
    lifeParagraphs: [
      "Setiap langkah kerja kami digerakkan oleh tujuan. Setiap batch Briket Arang Kelapa, Minyak Nilam, Minyak Cengkeh, Daun Jati Kering, dan Kayu SVLK dimulai dari tim yang peduli pada kemurnian dan transparansi.",
      "Di laboratorium QC, sentra pengadaan di Sulawesi, Sumatera, dan Jawa, hingga meja ekspor di Jakarta, kami menumbuhkan budaya rasa ingin tahu, integritas, dan kolaborasi.",
      "Di sini, ahli agronomi lapangan, analis laboratorium, dan spesialis ekspor bekerja berdampingan membawa produk terbaik Indonesia ke pasar dunia.",
    ],
    values: [
      {
        title: "Digerakkan Rasa Ingin Tahu",
        desc: "Terus menyempurnakan penyulingan, uji proksimat, dan kemasan ramah lingkungan.",
      },
      {
        title: "Integritas di Setiap Batch",
        desc: "Dokumen COA, MSDS, dan legalitas SVLK yang transparan tanpa kompromi.",
      },
      {
        title: "Aksi Kolaboratif",
        desc: "Bekerja berdampingan bersama 1.500+ petani dan pengrajin Indonesia.",
      },
      {
        title: "Berakar pada Tujuan",
        desc: "Memberdayakan komunitas pertanian lokal sambil melayani pasar global.",
      },
    ],
    bannerBadge: "KARIER",
    bannerTitle: "Bentuk Masa Depan Anda Bersama AGRI",
    bannerDesc:
      "Kami membangun ekosistem ekspor yang tangguh berbasis sains, integritas, dan talenta Indonesia. Temukan peran Anda bersama tim kami.",
    bannerLinkLabel: "Jelajahi kehidupan di AGRI →",
    bannerButtonLabel: "Lihat Posisi Terbuka",
    rolesTitle: "Posisi Terbuka di AGRI",
    roles: [
      {
        title: "International Export Sales Executive (EN / AR / ZH)",
        location: "Jakarta · Meja Ekspor",
        type: "Penuh Waktu",
        dept: "Komersial & RFQ",
      },
      {
        title: "Analis Laboratorium GC-MS & Proksimat",
        location: "Surabaya · Jawa Timur",
        type: "Penuh Waktu",
        dept: "Kualitas & Kepatuhan",
      },
      {
        title: "Spesialis Legalitas Kayu & SVLK",
        location: "Semarang · Jawa Tengah",
        type: "Penuh Waktu",
        dept: "Kehutanan & Kepatuhan",
      },
      {
        title: "Agronomis Pengadaan Regional",
        location: "Palu · Sulawesi Tengah",
        type: "Penuh Waktu",
        dept: "Jaringan Petani",
      },
    ],
    applyLabel: "Lamar via Email",
    storiesEyebrow: "KISAH DARI TIM KAMI",
    storiesTitle: "Kisah dari Tim Kami",
    stories: [
      {
        quote:
          "“...hadir dengan tenang, presisi dalam tujuan, dan berdampak nyata di perdagangan global...”",
        body: "Di AGRI, saya bekerja langsung bersama penyuling nilam di Sulawesi dan buyer parfum di Eropa. Melihat minyak suling stainless steel kami lolos setiap uji GC-MS selalu membanggakan tim kami.",
        name: "Nadia Lestari",
        role: "Lead Ekspor & Penjualan",
        initials: "NL",
      },
      {
        quote:
          "“...ketelitian di laboratorium membangun kepercayaan di setiap kontainer...”",
        body: "Setiap COA yang kami tandatangani mewakili pengujian proksimat dan kadar air yang ketat. Mengetahui briket kami terbakar bersih dengan abu < 2,2% adalah janji yang terjaga.",
        name: "Clarissa Tan",
        role: "Direktur Kualitas & Lab",
        initials: "CT",
      },
      {
        quote:
          "“...memberdayakan 1.500+ petani adalah jantung rantai pasok kami...”",
        body: "Bekerja di lapangan berarti membantu koperasi mitra menerapkan pengeringan dan sortasi standar ekspor agar hasil panen mereka bernilai tinggi.",
        name: "Reza Mahendra",
        role: "Direktur Rantai Pasok",
        initials: "RM",
      },
    ],
    milestonesEyebrow: "MERAYAKAN SETIAP PENCAPAIAN",
    milestonesTitle: "Merayakan Setiap Pencapaian",
    milestonesSubtitle:
      "Setiap musim panen, akreditasi laboratorium, dan keberangkatan kontainer ekspor adalah pencapaian bersama seluruh tim dan mitra petani.",
    milestones: [
      {
        caption: "Jaringan 1.500+ Petani & Pengrajin Mitra",
        tag: "TONGGAK PENGADAAN",
        desc: "Kemitraan koperasi langsung di Sulawesi, Sumatera, dan Jawa.",
      },
      {
        caption: "100% Kepatuhan Ekspor SVLK & COA",
        tag: "TONGGAK KUALITAS",
        desc: "Verifikasi ketat untuk seluruh 5 komoditas unggulan Indonesia.",
      },
      {
        caption: "Operasional Kontainer FCL & HQ Global",
        tag: "TONGGAK LOGISTIK",
        desc: "Pengapalan terpadu dari Tanjung Emas, Tanjung Perak, dan Tanjung Priok.",
      },
    ],
  },

  ZH: {
    heroTitle: "职业发展",
    heroSubtitle:
      "投身富有意义的事业，将印度尼西亚优质天然资源连接至全球 B2B 工业市场。",
    subTabs: [
      { id: "life-at-agri", label: "在 AGRI 工作" },
      { id: "values", label: "核心价值观" },
      { id: "stories", label: "员工故事" },
      { id: "open-roles", label: "热招职位" },
    ],
    lifeEyebrow: "在 AGRI 工作",
    lifeTitle: "激发更美好未来的工作场所",
    lifeParagraphs: [
      "我们的工作源于清晰的使命。每一批椰壳炭、广藿香油、丁香油、干制柚木叶与 SVLK 木材，都凝聚着对植物纯度与透明贸易的坚守。",
      "无论是在检测实验室、苏拉威西与爪哇的产地采购中心，还是雅加达的国际出口团队，我们都倡导探索精神、专业担当与共同成长。",
      "在这里，农艺专家、实验室分析师与国际贸易专员紧密协作，将印尼制造的高品质带向全球。",
    ],
    values: [
      {
        title: "探索与精进",
        desc: "持续优化蒸汽蒸馏、理化检测与可持续包装工艺。",
      },
      {
        title: "每批皆守信",
        desc: "随批提供透明的 COA、MSDS 与 SVLK 合法性认证文件。",
      },
      {
        title: "协同共赢",
        desc: "与 1,500+ 印尼农户和手工艺人携手共建稳定供应链。",
      },
      {
        title: "使命驱动",
        desc: "赋能乡村农业社区发展，同时高标准服务全球市场。",
      },
    ],
    bannerBadge: "加入我们",
    bannerTitle: "与 AGRI 共塑职业未来",
    bannerDesc:
      "我们正在打造由科学检测、诚信合规与印尼优秀人才驱动的现代化出口生态。探索您在 AGRI 的成长路径。",
    bannerLinkLabel: "了解 AGRI 团队文化 →",
    bannerButtonLabel: "查看热招职位",
    rolesTitle: "AGRI 热招职位",
    roles: [
      {
        title: "国际出口销售专员 (EN / AR / ZH)",
        location: "雅加达 · 国际出口部",
        type: "全职",
        dept: "商务与询盘",
      },
      {
        title: "GC-MS 与理化实验室分析师",
        location: "泗水 · 东爪哇",
        type: "全职",
        dept: "质量与合规",
      },
      {
        title: "SVLK 木材合法性合规专员",
        location: "三宝垄 · 中爪哇",
        type: "全职",
        dept: "林业与合规",
      },
      {
        title: "区域原产地采购农艺师",
        location: "帕卢 · 中苏拉威西",
        type: "全职",
        dept: "农户合作网络",
      },
    ],
    applyLabel: "通过邮件申请",
    storiesEyebrow: "员工心声",
    storiesTitle: "来自团队的真实故事",
    stories: [
      {
        quote: "“……沉稳专注、初心纯粹，在全球贸易中创造持久价值……”",
        body: "在 AGRI，我直接对接苏拉威西的广藿香蒸馏作坊和欧洲香料客户。看到我们的不锈钢蒸馏精油顺利通过每一项 GC-MS 检测，整个团队都深感自豪。",
        name: "Nadia Lestari",
        role: "国际出口与销售负责人",
        initials: "NL",
      },
      {
        quote: "“……实验室里的严谨，筑就了每一个货柜的信任基石……”",
        body: "我们签发的每一份 COA 报告都经过严格的水分与灰分测试。确保椰壳炭灰分低于 2.2%，是我们对全球客户的郑重承诺。",
        name: "Clarissa Tan",
        role: "质量与实验室总监",
        initials: "CT",
      },
      {
        quote: "“……赋能 1,500+ 农户是我们供应链的核心力量……”",
        body: "深入产区意味着帮助合作农户采用更规范的晾晒与分级方式，让优质采收获得应有的国际市场回报。",
        name: "Reza Mahendra",
        role: "供应链总监",
        initials: "RM",
      },
    ],
    milestonesEyebrow: "共庆每一个里程碑",
    milestonesTitle: "共庆每一个里程碑",
    milestonesSubtitle:
      "每一次丰收、实验室认证突破与国际集装箱启航，都是 AGRI 团队与合作农户共同创造的荣耀时刻。",
    milestones: [
      {
        caption: "1,500+ 合作农户与工匠网络",
        tag: "产地里程碑",
        desc: "覆盖苏拉威西、苏门答腊与爪哇的直采合作网络。",
      },
      {
        caption: "100% SVLK 与 COA 出口合规",
        tag: "品质里程碑",
        desc: "五大核心印尼出口商品全程可追溯、零妥协质检。",
      },
      {
        caption: "全球 FCL 与 HQ 整柜物流运营",
        tag: "物流里程碑",
        desc: "依托三宝垄、泗水与雅加达港口高效发运全球。",
      },
    ],
  },
};
