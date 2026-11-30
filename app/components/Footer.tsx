"use client";

import React from "react";
import Link from "next/link";
import type { Locale } from "../data/agri-catalog";
import { AgriLogo } from "./AgriLogo";

interface FooterProps {
  locale: Locale;
  onLocaleChange?: (locale: Locale) => void;
  onJumpToPage?: (pageZeroBased: number) => void;
}

const FOOTER_COPY: Record<
  Locale,
  {
    tagline: string;
    desc: string;
    contactLabel: string;
    cols: {
      commodities: string;
      company: string;
      compliance: string;
      inquiries: string;
    };
    links: {
      briquettes: string;
      patchouli: string;
      clove: string;
      teakLeaves: string;
      timber: string;
      about: string;
      farmers: string;
      sustainability: string;
      media: string;
      qc: string;
      docs: string;
      calculator: string;
      ports: string;
      rfq: string;
      sample: string;
      whatsapp: string;
    };
    copyright: string;
  }
> = {
  EN: {
    tagline: "High Quality Indonesian Natural Resources",
    desc: "B2B exporter, manufacturer, and aggregator connecting verified Indonesian origins directly to global industries.",
    contactLabel: "Export Desk",
    cols: {
      commodities: "Commodities",
      company: "Company",
      compliance: "Compliance & Logistics",
      inquiries: "Inquiries",
    },
    links: {
      briquettes: "Coconut Charcoal Briquettes",
      patchouli: "Patchouli Oil",
      clove: "Clove Oil",
      teakLeaves: "Dried Teak Leaves",
      timber: "Timber & Wood Products",
      about: "About AGRI",
      farmers: "Farmer Network",
      sustainability: "Sustainability",
      media: "Media & Catalog",
      qc: "Quality Control",
      docs: "Export Docs (COA / SVLK)",
      calculator: "Container Calculator",
      ports: "Ports of Loading",
      rfq: "Request for Quotation",
      sample: "Sample Request",
      whatsapp: "WhatsApp Business Direct",
    },
    copyright:
      "Copyright © 2026 AGRI — Indonesian Natural Resources. All Rights Reserved.",
  },
  ID: {
    tagline: "Sumber Daya Alam Indonesia Berkualitas Tinggi",
    desc: "Eksportir B2B, manufaktur, dan agregator yang menghubungkan sumber terverifikasi Indonesia ke industri global.",
    contactLabel: "Meja Ekspor",
    cols: {
      commodities: "Komoditas",
      company: "Perusahaan",
      compliance: "Kepatuhan & Logistik",
      inquiries: "Penawaran",
    },
    links: {
      briquettes: "Briket Arang Kelapa",
      patchouli: "Minyak Nilam",
      clove: "Minyak Cengkeh",
      teakLeaves: "Daun Jati Kering",
      timber: "Kayu & Timber SVLK",
      about: "Tentang AGRI",
      farmers: "Jaringan Petani Mitra",
      sustainability: "Keberlanjutan",
      media: "Media & Katalog",
      qc: "Quality Control",
      docs: "Dokumen Ekspor (COA / SVLK)",
      calculator: "Kalkulator Kontainer",
      ports: "Pelabuhan Muat",
      rfq: "Ajukan Penawaran (RFQ)",
      sample: "Permintaan Sampel",
      whatsapp: "WhatsApp Business Langsung",
    },
    copyright:
      "Hak Cipta © 2026 AGRI — Sumber Daya Alam Indonesia. Seluruh Hak Dilindungi.",
  },
  ZH: {
    tagline: "高品质印尼天然资源",
    desc: "立足印度尼西亚的 B2B 出口商、生产商与整合商，将经认证的印尼原产地直连全球工业市场。",
    contactLabel: "出口服务台",
    cols: {
      commodities: "核心商品",
      company: "关于企业",
      compliance: "合规与物流",
      inquiries: "商务咨询",
    },
    links: {
      briquettes: "椰壳活性炭块",
      patchouli: "广藿香精油",
      clove: "丁香精油",
      teakLeaves: "干制柚木叶",
      timber: "SVLK 认证木材",
      about: "关于 AGRI",
      farmers: "合作农户网络",
      sustainability: "可持续发展",
      media: "媒体与画册",
      qc: "实验室质检",
      docs: "出口单证 (COA / SVLK)",
      calculator: "集装箱装载测算",
      ports: "装运港口",
      rfq: "申请报价 (RFQ)",
      sample: "申请实验室样品",
      whatsapp: "WhatsApp 商务直连",
    },
    copyright: "版权所有 © 2026 AGRI — 印度尼西亚天然资源。保留所有权利。",
  },
};

export function Footer({ locale, onLocaleChange, onJumpToPage }: FooterProps) {
  const t = FOOTER_COPY[locale] ?? FOOTER_COPY.EN;

  const jumpOrLink = (pageZeroBased: number, label: string) => {
    if (onJumpToPage) {
      return (
        <button
          type="button"
          onClick={() => {
            onJumpToPage(pageZeroBased);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-left text-xs text-[#EDF2EE]/80 hover:text-white transition-colors cursor-pointer"
        >
          {label}
        </button>
      );
    }
    return (
      <Link
        href="/"
        className="text-xs text-[#EDF2EE]/80 hover:text-white transition-colors"
      >
        {label}
      </Link>
    );
  };

  return (
    <footer className="w-full bg-[#2B3D32] text-white relative overflow-hidden">
      {/* Subtle Tropical Botanical Line Overlay (8-10% opacity per design.md) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 320"
        className="absolute right-0 bottom-0 h-full w-auto opacity-[0.08] pointer-events-none select-none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M520 320 C540 200, 610 110, 740 30" />
        <path d="M560 240 C480 210, 440 150, 460 95 C520 120, 560 180, 560 240 Z" />
        <path d="M620 180 C690 165, 760 185, 790 230 C725 245, 655 225, 620 180 Z" />
        <circle cx="670" cy="110" r="85" />
      </svg>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-10 py-12 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Brand + Mission + Contact */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <AgriLogo variant="light" size="md" />
              <div className="text-[11px] text-[#7D9985] font-medium mt-1.5">
                {t.tagline}
              </div>
            </div>

            <p className="text-xs text-[#EDF2EE]/80 leading-relaxed max-w-sm">
              {t.desc}
            </p>

            <div className="pt-1 space-y-1.5 text-xs font-mono-tech text-[#EDF2EE]/85">
              <div className="text-[10px] font-sans uppercase tracking-widest text-[#C48B3F] font-semibold">
                {t.contactLabel}
              </div>
              <div>
                <a
                  href="mailto:export@agri-indonesia.com"
                  className="hover:text-white transition-colors"
                >
                  export@agri-indonesia.com
                </a>
              </div>
              <div className="text-[11px] text-[#EDF2EE]/65">
                IDSRG · IDSUB · IDTPP (Indonesia)
              </div>
            </div>
          </div>

          {/* Right Columns: 4 Navigation Columns per design.md */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="space-y-3">
              <h3 className="text-xs font-heading font-semibold uppercase tracking-wider text-white">
                {t.cols.commodities}
              </h3>
              <ul className="space-y-2">
                <li>{jumpOrLink(5, t.links.briquettes)}</li>
                <li>{jumpOrLink(6, t.links.patchouli)}</li>
                <li>{jumpOrLink(7, t.links.clove)}</li>
                <li>{jumpOrLink(7, t.links.teakLeaves)}</li>
                <li>{jumpOrLink(8, t.links.timber)}</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-heading font-semibold uppercase tracking-wider text-white">
                {t.cols.company}
              </h3>
              <ul className="space-y-2">
                <li>{jumpOrLink(2, t.links.about)}</li>
                <li>{jumpOrLink(4, t.links.farmers)}</li>
                <li>{jumpOrLink(4, t.links.sustainability)}</li>
                <li>{jumpOrLink(0, t.links.media)}</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-heading font-semibold uppercase tracking-wider text-white">
                {t.cols.compliance}
              </h3>
              <ul className="space-y-2">
                <li>{jumpOrLink(3, t.links.qc)}</li>
                <li>{jumpOrLink(9, t.links.docs)}</li>
                <li>{jumpOrLink(10, t.links.calculator)}</li>
                <li>{jumpOrLink(9, t.links.ports)}</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-heading font-semibold uppercase tracking-wider text-white">
                {t.cols.inquiries}
              </h3>
              <ul className="space-y-2">
                <li>{jumpOrLink(11, t.links.rfq)}</li>
                <li>{jumpOrLink(11, t.links.sample)}</li>
                <li>
                  <a
                    href="https://wa.me/628110000000?text=Hello%20AGRI%20Export%20Team"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D7A45E] hover:text-white transition-colors"
                  >
                    {t.links.whatsapp} ↗
                  </a>
                </li>
              </ul>

              {onLocaleChange && (
                <div className="pt-2 flex items-center gap-2 text-[11px] font-mono-tech">
                  {(
                    [
                      { value: "EN", label: "EN" },
                      { value: "ID", label: "ID" },
                      { value: "ZH", label: "中文" },
                    ] as const
                  ).map((l, idx) => (
                    <React.Fragment key={l.value}>
                      {idx > 0 && <span className="text-white/25">|</span>}
                      <button
                        type="button"
                        onClick={() => onLocaleChange(l.value)}
                        className={`cursor-pointer transition-colors ${
                          locale === l.value
                            ? "text-white font-bold"
                            : "text-[#EDF2EE]/60 hover:text-white"
                        }`}
                      >
                        {l.label}
                      </button>
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar (#1C2921 Midnight Moss per design.md) */}
      <div className="w-full bg-[#1C2921] py-3.5 px-4 text-center">
        <p className="text-[11px] text-[#EDF2EE]/75 font-mono-tech">
          {t.copyright}
        </p>
      </div>
    </footer>
  );
}
