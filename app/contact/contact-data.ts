import type { Locale } from "../data/agri-catalog";

export interface ContactCopy {
  heroTitle: string;
  heroSubtitle: string;
  deskEyebrow: string;
  deskTitle: string;
  deskDesc: string;
  slaBadge: string;
  officeLabel: string;
  officeAddress: string;
  portsLabel: string;
  portsList: string[];
  directLabel: string;
  whatsappLabel: string;
  formEyebrow: string;
  formTitle: string;
  bulkToggle: string;
  sampleToggle: string;
  fields: {
    name: string;
    company: string;
    country: string;
    email: string;
    whatsapp: string;
    commodity: string;
    quantity: string;
    incoterm: string;
    notes: string;
    notesPlaceholder: string;
    submit: string;
  };
  submitted: {
    badge: string;
    title: string;
    desc: string;
    reset: string;
  };
}

export const CONTACT_COPY: Record<Locale, ContactCopy> = {
  EN: {
    heroTitle: "Contact Us",
    heroSubtitle:
      "Connect directly with AGRI's B2B Export Desk for FOB/CIF quotations, COA/MSDS documentation, and laboratory samples.",
    deskEyebrow: "GLOBAL B2B EXPORT DESK",
    deskTitle: "Direct Indonesian Commodity Sourcing",
    deskDesc:
      "Whether you are procuring 20ft/40ft FCL containers or requesting a trial sample, our export specialists respond within 24 hours.",
    slaBadge: "24h Export RFQ Response",
    officeLabel: "Headquarters & Export Desk",
    officeAddress: "Jl. Jend. Sudirman Kav. 52–53, Jakarta Selatan, Indonesia",
    portsLabel: "Primary Ports of Loading",
    portsList: [
      "Tanjung Priok (IDTPP) — Jakarta",
      "Tanjung Perak (IDSUB) — East Java",
      "Tanjung Emas (IDSRG) — Central Java",
    ],
    directLabel: "Direct Channels",
    whatsappLabel: "Chat via WhatsApp Business →",
    formEyebrow: "REQUEST FOR QUOTATION",
    formTitle: "Submit an RFQ or Sample Request",
    bulkToggle: "Bulk Quotation (FCL / LCL)",
    sampleToggle: "Lab / Trial Sample Request",
    fields: {
      name: "Full Name *",
      company: "Company Name *",
      country: "Destination Country *",
      email: "Corporate Email *",
      whatsapp: "WhatsApp / Phone *",
      commodity: "Select Commodity *",
      quantity: "Estimated Quantity",
      incoterm: "Shipping Incoterms",
      notes: "Specifications / OEM Packaging Notes",
      notesPlaceholder:
        "Cube size, PA% target, drum size, SVLK dimensions, or custom OEM/ODM branding...",
      submit: "Submit Export Inquiry →",
    },
    submitted: {
      badge: "RFQ Logged · 24h SLA",
      title: "Thank You for Your Inquiry",
      desc: "Our B2B Export Sales team has received your request and will send a tailored quotation with COA/MSDS documentation shortly.",
      reset: "Submit Another Inquiry",
    },
  },
  ID: {
    heroTitle: "Hubungi Kami",
    heroSubtitle:
      "Terhubung langsung dengan Meja Ekspor B2B AGRI untuk penawaran FOB/CIF, dokumen COA/MSDS, dan permintaan sampel.",
    deskEyebrow: "MEJA EKSPOR B2B GLOBAL",
    deskTitle: "Pengadaan Langsung Komoditas Indonesia",
    deskDesc:
      "Baik untuk pemesanan kontainer 20ft/40ft FCL maupun permintaan sampel uji lab, tim ekspor kami merespons dalam 24 jam.",
    slaBadge: "Respon RFQ Ekspor 24 Jam",
    officeLabel: "Kantor Pusat & Meja Ekspor",
    officeAddress: "Jl. Jend. Sudirman Kav. 52–53, Jakarta Selatan, Indonesia",
    portsLabel: "Pelabuhan Muat Utama",
    portsList: [
      "Tanjung Priok (IDTPP) — Jakarta",
      "Tanjung Perak (IDSUB) — Jawa Timur",
      "Tanjung Emas (IDSRG) — Jawa Tengah",
    ],
    directLabel: "Kontak Langsung",
    whatsappLabel: "Chat via WhatsApp Business →",
    formEyebrow: "PERMINTAAN PENAWARAN (RFQ)",
    formTitle: "Ajukan RFQ atau Permintaan Sampel",
    bulkToggle: "Penawaran Bulk (FCL / LCL)",
    sampleToggle: "Permintaan Sampel Uji Lab",
    fields: {
      name: "Nama Lengkap *",
      company: "Nama Perusahaan *",
      country: "Negara Tujuan *",
      email: "Email Korporat *",
      whatsapp: "Nomor WhatsApp / Telepon *",
      commodity: "Pilih Komoditas *",
      quantity: "Estimasi Kuantitas",
      incoterm: "Terminologi Pengiriman",
      notes: "Catatan Spesifikasi / Kemasan OEM",
      notesPlaceholder:
        "Ukuran kubus briket, target PA%, ukuran drum, dimensi kayu SVLK, atau kemasan OEM...",
      submit: "Kirim Permintaan Ekspor →",
    },
    submitted: {
      badge: "RFQ Tercatat · SLA 24 Jam",
      title: "Terima Kasih atas Permintaan Anda",
      desc: "Tim Sales Ekspor B2B kami telah menerima permintaan Anda dan akan segera mengirimkan penawaran beserta dokumen COA/MSDS.",
      reset: "Kirim Permintaan Lain",
    },
  },
  ZH: {
    heroTitle: "联系我们",
    heroSubtitle:
      "直接联系 AGRI 全球 B2B 出口服务台，获取 FOB/CIF 报价单、COA/MSDS 报告及实验室检测样品。",
    deskEyebrow: "全球 B2B 出口服务台",
    deskTitle: "印度尼西亚大宗商品产地直采",
    deskDesc:
      "无论是整柜 (20ft/40ft FCL) 采购还是实验室样品寄送，我们的出口专员均会在 24 小时内响应。",
    slaBadge: "24 小时出口询盘响应",
    officeLabel: "总部与国际出口部",
    officeAddress: "Jl. Jend. Sudirman Kav. 52–53, Jakarta Selatan, Indonesia",
    portsLabel: "主要装运港口",
    portsList: [
      "丹戎不碌港 (IDTPP) — 雅加达",
      "丹戎佩拉港 (IDSUB) — 东爪哇",
      "丹戎艾玛斯港 (IDSRG) — 中爪哇",
    ],
    directLabel: "直连渠道",
    whatsappLabel: "通过 WhatsApp Business 联系 →",
    formEyebrow: "询价单 (RFQ)",
    formTitle: "提交报价申请或样品请求",
    bulkToggle: "整柜 / 拼箱批量询价",
    sampleToggle: "实验室测试样品申请",
    fields: {
      name: "姓名 *",
      company: "公司名称 *",
      country: "目的国家 *",
      email: "企业邮箱 *",
      whatsapp: "WhatsApp / 联系电话 *",
      commodity: "选择出口商品 *",
      quantity: "预计采购数量",
      incoterm: "国际贸易条款",
      notes: "产品规格 / OEM 包装要求备注",
      notesPlaceholder:
        "椰壳炭尺寸、广藿香醇指标、铁桶规格、SVLK 木材尺寸或 OEM 定制包装说明...",
      submit: "提交出口询盘 →",
    },
    submitted: {
      badge: "询盘已受理 · 24 小时响应",
      title: "感谢您的商务询盘",
      desc: "我们的 B2B 出口销售团队已收到您的需求，将尽快为您发送定制报价及 COA/MSDS 文件。",
      reset: "提交新的询盘",
    },
  },
};
