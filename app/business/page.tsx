"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useLocale } from "../components/LocaleProvider";
import {
  AboutBotanicalCollage,
  CommodityIllustration,
} from "../components/EditorialArt";
import { BUSINESS_COPY } from "./business-data";

/*
  Palet (sama dengan halaman About)
  forest  #283213  latar gelap, judul
  canopy  #3C4A1C  hijau utama
  paper   #F5F7EB  latar halaman
  line    #DDE4CB  garis tipis
  ink     #262F13  teks isi
  muted   #616B4B  teks sekunder
  resin   #8AA52A  aksen, versi terang di latar gelap #C4DA63
*/

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8AA52A]";

const FIELD =
  "mt-1.5 w-full rounded-md border border-[#CFD8B7] bg-white px-3 text-base text-[#283213] focus:border-[#3C4A1C] focus:outline-none focus:ring-2 focus:ring-[#8AA52A]/40";

// Navigasi tab dengan panah, Home, dan End. Mengembalikan fokus ke tab baru.
function onTabKeys(
  e: React.KeyboardEvent,
  count: number,
  current: number,
  select: (i: number) => void,
  prefix: string
) {
  let i = current;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") i = (current + 1) % count;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
    i = (current - 1 + count) % count;
  else if (e.key === "Home") i = 0;
  else if (e.key === "End") i = count - 1;
  else return;
  e.preventDefault();
  select(i);
  requestAnimationFrame(() =>
    document.getElementById(`${prefix}-tab-${i}`)?.focus()
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`h-5 w-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

export default function BusinessPage() {
  const { locale, setLocale } = useLocale();
  const [activeSubTab, setActiveSubTab] = useState(0);
  const [activeProductId, setActiveProductId] = useState("briquettes");
  const [commodity, setCommodity] = useState("briquettes");
  const [sent, setSent] = useState(false);

  const t = BUSINESS_COPY[locale] ?? BUSINESS_COPY.EN;
  const activeProduct =
    t.highlighted.find((h) => h.id === activeProductId) ?? t.highlighted[0];
  const productIdx = t.highlighted.findIndex((h) => h.id === activeProduct.id);

  const handleSubTabClick = (idx: number) => {
    setActiveSubTab(idx);
    const mapIds = ["briquettes", "patchouli", "timber", "timber"];
    setActiveProductId(mapIds[idx] ?? "briquettes");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("highlighted-products")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col bg-[#F5F7EB] text-[#262F13]"
    >
      {/* Animasi hanya muncul saat orang berganti produk, dan dimatikan bila diminta */}
      <style>{`
        @keyframes agri-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .agri-swap { animation: agri-swap .35s ease-out both; } }
      `}</style>

      <Navbar locale={locale} onLocaleChange={setLocale} />

      {/* Hero: kontur lahan + pintasan ke produk */}
      <section className="relative overflow-hidden bg-[#283213] text-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 460"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          stroke="#A5C639"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        >
          <g transform="translate(1130 240)">
            {[1.15, 0.95, 0.77, 0.6, 0.44, 0.3, 0.17].map((s, i) => (
              <path
                key={s}
                vectorEffect="non-scaling-stroke"
                transform={`rotate(${i * 9}) scale(${s})`}
                d="M0 -300 C120 -310 260 -220 300 -90 C340 50 270 200 130 260 C-10 320 -190 290 -270 170 C-350 50 -320 -120 -210 -220 C-140 -280 -70 -295 0 -300 Z"
              />
            ))}
          </g>
        </svg>

        <div className="relative mx-auto flex min-h-[340px] w-full max-w-[1200px] flex-col justify-end px-5 pb-6 pt-16 md:min-h-[440px] md:px-10">
          <h1 className="max-w-3xl text-4xl font-heading font-bold leading-[1.05] tracking-tight md:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E2EACA]">
            {t.heroSubtitle}
          </p>

          <nav
            aria-label="Products"
            className="mt-10 flex flex-wrap gap-x-8 border-t border-white/15"
          >
            {t.subTabs.map((label, idx) => {
              const active = activeSubTab === idx;
              return (
                <button
                  key={label}
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => handleSubTabClick(idx)}
                  className={`-mt-px cursor-pointer border-t-2 py-4 text-sm transition-colors ${FOCUS} ${active
                      ? "border-[#C4DA63] font-semibold text-white"
                      : "border-transparent text-[#E2EACA] hover:text-white"
                    }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Industri: sel lebar gelap, sel biasa terang */}
      <section className="py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid gap-4 md:grid-cols-12 md:gap-10">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:col-span-6 md:text-4xl">
              {t.industriesTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#616B4B] md:col-span-6 md:self-end">
              {t.industriesDesc}
            </p>
          </div>

          <div className="mt-10 grid grid-flow-dense gap-4 md:grid-cols-4">
            {t.industries.map((item) => (
              <article
                key={item.title}
                className={`flex min-h-[190px] flex-col justify-end rounded-lg p-6 md:p-7 ${item.wide
                    ? "bg-[#283213] text-white md:col-span-2"
                    : "border border-[#DDE4CB] bg-white text-[#262F13] md:col-span-1"
                  }`}
              >
                <h3
                  className={`font-heading font-bold leading-snug ${item.wide ? "text-2xl" : "text-lg text-[#283213]"
                    }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-base leading-relaxed ${item.wide ? "max-w-[46ch] text-[#E2EACA]" : "text-[#616B4B]"
                    }`}
                >
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sains: kolase botani + daftar pegangan */}
      <section className="border-t border-[#DDE4CB] bg-white py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 px-5 md:grid-cols-12 md:gap-14 md:px-10">
          <div className="md:col-span-5">
            <div className="flex items-center justify-center rounded-lg bg-[#EAF0D8] p-8 md:p-12">
              <div className="w-full max-w-[17rem]">
                <AboutBotanicalCollage />
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:text-4xl">
              {t.scienceTitle}
            </h2>
            <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-[#262F13]">
              {t.scienceDesc}
            </p>

            <ul className="mt-8 border-t border-[#DDE4CB]">
              {t.scienceList.map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-3 border-b border-[#DDE4CB] py-4 text-base font-medium text-[#283213]"
                >
                  <CheckIcon className="text-[#8AA52A]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Produk unggulan */}
      <section
        id="highlighted-products"
        className="scroll-mt-6 py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <h2 className="max-w-2xl text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:text-4xl">
            {t.highlightedTitle}
          </h2>

          <div
            role="tablist"
            aria-label={t.highlightedTitle}
            className="mt-10 flex gap-8 overflow-x-auto border-b border-[#DDE4CB]"
          >
            {t.highlighted.map((item, idx) => {
              const active = item.id === activeProduct.id;
              return (
                <button
                  key={item.id}
                  id={`product-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="product-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveProductId(item.id)}
                  onKeyDown={(e) =>
                    onTabKeys(
                      e,
                      t.highlighted.length,
                      productIdx,
                      (i) => setActiveProductId(t.highlighted[i].id),
                      "product"
                    )
                  }
                  className={`-mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-3 text-lg font-heading transition-colors ${FOCUS} ${active
                      ? "border-[#8AA52A] font-semibold text-[#283213]"
                      : "border-transparent text-[#616B4B] hover:text-[#283213]"
                    }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div
            key={activeProduct.id}
            id="product-panel"
            role="tabpanel"
            aria-labelledby={`product-tab-${productIdx}`}
            className="agri-swap mt-10 grid gap-8 md:grid-cols-12 md:gap-12"
          >
            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="rounded bg-[#EAF0D8] px-2 py-0.5 text-sm font-semibold tabular-nums text-[#3C4A1C]">
                  {activeProduct.hsCode}
                </span>
                <span className="text-sm text-[#616B4B]">
                  {activeProduct.packaging}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-heading font-bold text-[#283213] md:text-3xl">
                {activeProduct.title}
              </h3>
              <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-[#262F13]">
                {activeProduct.desc}
              </p>

              <ul className="mt-6 border-t border-[#DDE4CB]">
                {activeProduct.specs.map((s) => (
                  <li
                    key={s}
                    className="border-b border-[#DDE4CB] py-3 text-base tabular-nums text-[#283213]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="flex min-h-[320px] flex-col items-center justify-between gap-6 rounded-lg bg-[#283213] p-8 text-white">
                <div className="flex flex-1 items-center justify-center">
                  <div className="scale-125">
                    <CommodityIllustration id={activeProduct.id} />
                  </div>
                </div>
                <a
                  href="#connect-agri"
                  onClick={() => setCommodity(activeProduct.id)}
                  className={`inline-flex h-11 w-full items-center justify-center rounded-md bg-[#C4DA63] px-5 text-sm font-semibold text-[#283213] transition-colors hover:bg-[#D4E783] ${FOCUS}`}
                >
                  {t.form.submit}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kreasi: grid bergaris, bukan kartu */}
      <section className="border-t border-[#DDE4CB] bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-xl text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:text-4xl">
              {t.creationsTitle}
            </h2>
            <Link
              href="/"
              className={`rounded text-base font-medium text-[#3C4A1C] underline underline-offset-4 hover:text-[#283213] ${FOCUS}`}
            >
              {t.viewAllLabel}
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 border-l border-t border-[#DDE4CB] md:grid-cols-4">
            {t.creations.map((c) => (
              <li
                key={c.name}
                className="flex flex-col items-center border-b border-r border-[#DDE4CB] px-4 py-8 text-center"
              >
                <div className="mb-3">
                  <CommodityIllustration id={c.id} />
                </div>
                <div className="font-heading font-bold text-[#283213]">
                  {c.name}
                </div>
                <div className="mt-1 text-sm text-[#616B4B]">{c.sub}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hubungi kami: latar gelap, form di atas kartu putih */}
      <section
        id="connect-agri"
        className="scroll-mt-6 bg-[#283213] py-16 text-white md:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1100px] gap-10 px-5 md:grid-cols-12 md:gap-14 md:px-10">
          <div className="md:col-span-5">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight md:text-4xl">
              {t.connectTitle}
            </h2>

            <ul className="mt-8 border-t border-white/15">
              <li className="border-b border-white/10 py-4">
                <div className="text-lg font-heading font-semibold text-[#C4DA63]">
                  24h RFQ SLA
                </div>
              </li>
              <li className="border-b border-white/10 py-4">
                <div className="text-lg font-heading font-semibold">
                  100% COA &amp; SVLK Verified
                </div>
              </li>
              <li className="border-b border-white/10 py-4 text-base leading-relaxed text-[#E2EACA]">
                Direct export quotations (FOB / CIF / CFR / EXW) from Tanjung
                Emas, Tanjung Perak &amp; Tanjung Priok.
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-white p-6 text-[#262F13] md:col-span-7 md:p-8">
            {sent ? (
              <div role="status" className="flex items-start gap-3">
                <CheckIcon className="mt-0.5 text-[#3C4A1C]" />
                <div>
                  <div className="text-lg font-heading font-bold text-[#283213]">
                    {t.form.sentTitle}
                  </div>
                  <p className="mt-1 text-base leading-relaxed text-[#616B4B]">
                    {t.form.sentDesc}
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <label className="block text-sm font-medium text-[#283213]">
                  {t.form.name}
                  <input
                    required
                    type="text"
                    autoComplete="name"
                    className={`${FIELD} h-11`}
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-[#283213]">
                    {t.form.company}
                    <input
                      required
                      type="text"
                      autoComplete="organization"
                      className={`${FIELD} h-11`}
                    />
                  </label>
                  <label className="block text-sm font-medium text-[#283213]">
                    {t.form.email}
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      className={`${FIELD} h-11`}
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium text-[#283213]">
                  {t.form.commodity}
                  <select
                    value={commodity}
                    onChange={(e) => setCommodity(e.target.value)}
                    className={`${FIELD} h-11`}
                  >
                    {t.highlighted.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.tab} — {h.hsCode}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-medium text-[#283213]">
                  {t.form.message}
                  <textarea rows={4} className={`${FIELD} py-2.5`} />
                </label>

                <button
                  type="submit"
                  className={`inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#3C4A1C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#283213] sm:w-auto ${FOCUS}`}
                >
                  {t.form.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}