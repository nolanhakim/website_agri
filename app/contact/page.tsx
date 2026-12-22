"use client";

import React, { useState } from "react";
import { COMMODITIES } from "../data/agri-catalog";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useLocale } from "../components/LocaleProvider";
import { CONTACT_COPY } from "./contact-data";

/*
  Palet (sama dengan halaman About, Business, dan Career)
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

const LABEL = "block text-sm font-medium text-[#283213]";

const FIELD =
  "mt-1.5 w-full rounded-md border border-[#CFD8B7] bg-white px-3 text-base text-[#283213] placeholder:text-[#8B9279] focus:border-[#3C4A1C] focus:outline-none focus:ring-2 focus:ring-[#8AA52A]/40";

const SEGMENT =
  "flex items-center justify-center rounded text-sm font-medium text-[#3E4630] transition-colors peer-checked:bg-[#3C4A1C] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#8AA52A]";

const QUANTITIES = [
  "Sample (1–5 kg)",
  "MOQ / LCL",
  "1 × 20ft FCL",
  "1 × 40ft HQ",
  "Monthly Contract",
];
const INCOTERMS = ["FOB", "CIF", "CFR", "EXW"];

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

export default function ContactPage() {
  const { locale, setLocale } = useLocale();
  const [inquiryType, setInquiryType] = useState<"Quotation" | "Sample">(
    "Quotation"
  );
  const [quantity, setQuantity] = useState("1 × 20ft FCL");
  const [incoterm, setIncoterm] = useState("FOB");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const t = CONTACT_COPY[locale] ?? CONTACT_COPY.EN;

  // Memilih "Sample" otomatis menyesuaikan jumlah, dan sebaliknya.
  const chooseInquiry = (type: "Quotation" | "Sample") => {
    setInquiryType(type);
    if (type === "Sample") setQuantity("Sample (1–5 kg)");
    else if (quantity === "Sample (1–5 kg)") setQuantity("1 × 20ft FCL");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedRef(
      `AGRI-${new Date().getFullYear()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`
    );
  };

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col bg-[#F5F7EB] text-[#262F13]"
    >
      <style>{`
        @keyframes agri-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .agri-swap { animation: agri-swap .35s ease-out both; } }
      `}</style>

      <Navbar locale={locale} onLocaleChange={setLocale} />

      {/* Hero: kontur lahan */}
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

        <div className="relative mx-auto flex min-h-[280px] w-full max-w-[1200px] flex-col justify-end px-5 pb-12 pt-16 md:min-h-[360px] md:px-10 md:pb-14">
          <h1 className="max-w-3xl text-4xl font-heading font-bold leading-[1.05] tracking-tight md:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E2EACA]">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="flex-1 py-12 md:py-20">
        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
          {/* Form: aksi utama halaman ini */}
          <div className="rounded-lg border border-[#DDE4CB] bg-white p-6 md:p-9 lg:col-span-7">
            {submittedRef ? (
              <div role="status" className="agri-swap py-6">
                <p className="flex items-center gap-2 text-base font-semibold text-[#3C4A1C]">
                  <CheckIcon />
                  {t.submitted.badge}
                </p>
                <h2 className="mt-4 text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213]">
                  {t.submitted.title}
                </h2>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#262F13]">
                  {t.submitted.desc}
                </p>

                <div className="mt-6 inline-flex items-baseline gap-3 rounded-md border border-[#DDE4CB] bg-[#F5F7EB] px-4 py-3">
                  <span className="text-sm text-[#616B4B]">Ref</span>
                  <span className="text-lg font-semibold tabular-nums text-[#283213]">
                    {submittedRef}
                  </span>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className={`inline-flex h-11 cursor-pointer items-center rounded-md bg-[#3C4A1C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#283213] ${FOCUS}`}
                  >
                    {t.submitted.reset}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-heading font-bold tracking-tight text-[#283213] md:text-3xl">
                  {t.formTitle}
                </h2>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Jenis permintaan */}
                  <div
                    role="radiogroup"
                    aria-label={t.formTitle}
                    className="grid grid-cols-2 gap-1 rounded-md bg-[#EAF0D8] p-1"
                  >
                    {(["Quotation", "Sample"] as const).map((type) => (
                      <label key={type} className="cursor-pointer">
                        <input
                          type="radio"
                          name="inquiry"
                          className="peer sr-only"
                          checked={inquiryType === type}
                          onChange={() => chooseInquiry(type)}
                        />
                        <span className={`${SEGMENT} h-10`}>
                          {type === "Quotation" ? t.bulkToggle : t.sampleToggle}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Data pemohon */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className={LABEL}>
                      {t.fields.name}
                      <input
                        required
                        type="text"
                        autoComplete="name"
                        placeholder="Tariq Al-Mansoor"
                        className={`${FIELD} h-11`}
                      />
                    </label>
                    <label className={LABEL}>
                      {t.fields.company}
                      <input
                        required
                        type="text"
                        autoComplete="organization"
                        placeholder="Al-Noor Trading LLC"
                        className={`${FIELD} h-11`}
                      />
                    </label>
                    <label className={LABEL}>
                      {t.fields.country}
                      <input
                        required
                        type="text"
                        autoComplete="country-name"
                        placeholder="UAE / Germany / China / USA"
                        className={`${FIELD} h-11`}
                      />
                    </label>
                    <label className={LABEL}>
                      {t.fields.email}
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        placeholder="procurement@company.com"
                        className={`${FIELD} h-11`}
                      />
                    </label>
                    <label className={`${LABEL} sm:col-span-2`}>
                      {t.fields.whatsapp}
                      <input
                        required
                        type="tel"
                        autoComplete="tel"
                        placeholder="+62 811 0000 000"
                        className={`${FIELD} h-11`}
                      />
                    </label>
                  </div>

                  {/* Detail permintaan */}
                  <div className="grid gap-4 border-t border-[#DDE4CB] pt-5 sm:grid-cols-2">
                    <label className={`${LABEL} sm:col-span-2`}>
                      {t.fields.commodity}
                      <select
                        defaultValue={COMMODITIES[0].id}
                        className={`${FIELD} h-11`}
                      >
                        {COMMODITIES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.code}. {c.name} ({c.hsCode})
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className={LABEL}>
                      {t.fields.quantity}
                      <select
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className={`${FIELD} h-11`}
                      >
                        {QUANTITIES.map((q) => (
                          <option key={q} value={q}>
                            {q}
                          </option>
                        ))}
                      </select>
                    </label>

                    <fieldset>
                      <legend className={LABEL}>{t.fields.incoterm}</legend>
                      <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-md bg-[#EAF0D8] p-1">
                        {INCOTERMS.map((term) => (
                          <label key={term} className="cursor-pointer">
                            <input
                              type="radio"
                              name="incoterm"
                              className="peer sr-only"
                              checked={incoterm === term}
                              onChange={() => setIncoterm(term)}
                            />
                            <span className={`${SEGMENT} h-9 font-semibold`}>
                              {term}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <label className={`${LABEL} sm:col-span-2`}>
                      {t.fields.notes}
                      <textarea
                        rows={4}
                        placeholder={t.fields.notesPlaceholder}
                        className={`${FIELD} py-2.5`}
                      />
                    </label>
                  </div>

                  <button
                    type="submit"
                    className={`inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#3C4A1C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#283213] sm:w-auto ${FOCUS}`}
                  >
                    {t.fields.submit}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Export desk: kontak langsung, tetap terlihat saat form di-scroll */}
          <aside className="rounded-lg bg-[#283213] p-7 text-white md:p-9 lg:sticky lg:top-6 lg:col-span-5">
            <p className="flex items-center gap-2 text-sm font-medium text-[#C4DA63]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#C4DA63]"
              />
              {t.slaBadge}
            </p>
            <h2 className="mt-4 text-2xl font-heading font-bold leading-snug md:text-3xl">
              {t.deskTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#E2EACA]">
              {t.deskDesc}
            </p>

            <dl className="mt-8 border-t border-white/15">
              <div className="border-b border-white/10 py-5">
                <dt className="text-sm font-medium text-[#C4DA63]">
                  {t.officeLabel}
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-[#F1F5E5]">
                  {t.officeAddress}
                </dd>
              </div>

              <div className="border-b border-white/10 py-5">
                <dt className="text-sm font-medium text-[#C4DA63]">
                  {t.portsLabel}
                </dt>
                <dd className="mt-1.5">
                  <ul className="space-y-1 text-base text-[#F1F5E5]">
                    {t.portsList.map((port) => (
                      <li key={port}>{port}</li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-sm font-medium text-[#C4DA63]">
                  {t.directLabel}
                </dt>
                <dd className="mt-1.5">
                  <a
                    href="mailto:export@agri-indonesia.com"
                    className={`rounded text-base text-[#F1F5E5] underline underline-offset-4 hover:text-white ${FOCUS}`}
                  >
                    export@agri-indonesia.com
                  </a>
                  <div className="mt-4">
                    <a
                      href="https://wa.me/628110000000?text=Hello%20AGRI%20Export%20Team"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-11 items-center rounded-md bg-[#C4DA63] px-6 text-sm font-semibold text-[#283213] transition-colors hover:bg-[#D4E783] ${FOCUS}`}
                    >
                      {t.whatsappLabel}
                    </a>
                  </div>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <Footer locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}