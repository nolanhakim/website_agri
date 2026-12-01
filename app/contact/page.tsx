"use client";

import React, { useState } from "react";
import { COMMODITIES } from "../data/agri-catalog";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useLocale } from "../components/LocaleProvider";
import { CONTACT_COPY } from "./contact-data";

/*
  Palet (sama dengan halaman About, Business, dan Career)
  forest  #14261C  latar gelap, judul
  canopy  #1F3A2A  hijau utama
  paper   #F5F7F2  latar halaman
  line    #D9E0D3  garis tipis
  ink     #1E2A22  teks isi
  muted   #5F6D63  teks sekunder
  resin   #B9772B  aksen, versi terang di latar gelap #E2B26B
*/

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9772B]";

const LABEL = "block text-sm font-medium text-[#14261C]";

const FIELD =
  "mt-1.5 w-full rounded-md border border-[#C9D3C5] bg-white px-3 text-base text-[#14261C] placeholder:text-[#8A9890] focus:border-[#1F3A2A] focus:outline-none focus:ring-2 focus:ring-[#B9772B]/40";

const SEGMENT =
  "flex items-center justify-center rounded text-sm font-medium text-[#3D4740] transition-colors peer-checked:bg-[#1F3A2A] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#B9772B]";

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
      className="flex min-h-screen flex-col bg-[#F5F7F2] text-[#1E2A22]"
    >
      <style>{`
        @keyframes agri-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .agri-swap { animation: agri-swap .35s ease-out both; } }
      `}</style>

      <Navbar locale={locale} onLocaleChange={setLocale} />

      {/* Hero: kontur lahan */}
      <section className="relative overflow-hidden bg-[#14261C] text-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 460"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          stroke="#8FB394"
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
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DCE7DD]">
            {t.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="flex-1 py-12 md:py-20">
        <div className="mx-auto grid w-full max-w-[1200px] items-start gap-8 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
          {/* Form: aksi utama halaman ini */}
          <div className="rounded-lg border border-[#D9E0D3] bg-white p-6 md:p-9 lg:col-span-7">
            {submittedRef ? (
              <div role="status" className="agri-swap py-6">
                <p className="flex items-center gap-2 text-base font-semibold text-[#1F3A2A]">
                  <CheckIcon />
                  {t.submitted.badge}
                </p>
                <h2 className="mt-4 text-3xl font-heading font-bold leading-tight tracking-tight text-[#14261C]">
                  {t.submitted.title}
                </h2>
                <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#1E2A22]">
                  {t.submitted.desc}
                </p>

                <div className="mt-6 inline-flex items-baseline gap-3 rounded-md border border-[#D9E0D3] bg-[#F5F7F2] px-4 py-3">
                  <span className="text-sm text-[#5F6D63]">Ref</span>
                  <span className="text-lg font-semibold tabular-nums text-[#14261C]">
                    {submittedRef}
                  </span>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className={`inline-flex h-11 cursor-pointer items-center rounded-md bg-[#1F3A2A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#14261C] ${FOCUS}`}
                  >
                    {t.submitted.reset}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-heading font-bold tracking-tight text-[#14261C] md:text-3xl">
                  {t.formTitle}
                </h2>

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Jenis permintaan */}
                  <div
                    role="radiogroup"
                    aria-label={t.formTitle}
                    className="grid grid-cols-2 gap-1 rounded-md bg-[#E6EDE0] p-1"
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
                  <div className="grid gap-4 border-t border-[#D9E0D3] pt-5 sm:grid-cols-2">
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
                      <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-md bg-[#E6EDE0] p-1">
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
                    className={`inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md bg-[#1F3A2A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#14261C] sm:w-auto ${FOCUS}`}
                  >
                    {t.fields.submit}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Export desk: kontak langsung, tetap terlihat saat form di-scroll */}
          <aside className="rounded-lg bg-[#14261C] p-7 text-white md:p-9 lg:sticky lg:top-6 lg:col-span-5">
            <p className="flex items-center gap-2 text-sm font-medium text-[#E2B26B]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#E2B26B]"
              />
              {t.slaBadge}
            </p>
            <h2 className="mt-4 text-2xl font-heading font-bold leading-snug md:text-3xl">
              {t.deskTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#DCE7DD]">
              {t.deskDesc}
            </p>

            <dl className="mt-8 border-t border-white/15">
              <div className="border-b border-white/10 py-5">
                <dt className="text-sm font-medium text-[#E2B26B]">
                  {t.officeLabel}
                </dt>
                <dd className="mt-1.5 text-base leading-relaxed text-[#EEF4EE]">
                  {t.officeAddress}
                </dd>
              </div>

              <div className="border-b border-white/10 py-5">
                <dt className="text-sm font-medium text-[#E2B26B]">
                  {t.portsLabel}
                </dt>
                <dd className="mt-1.5">
                  <ul className="space-y-1 text-base text-[#EEF4EE]">
                    {t.portsList.map((port) => (
                      <li key={port}>{port}</li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-sm font-medium text-[#E2B26B]">
                  {t.directLabel}
                </dt>
                <dd className="mt-1.5">
                  <a
                    href="mailto:export@agri-indonesia.com"
                    className={`rounded text-base text-[#EEF4EE] underline underline-offset-4 hover:text-white ${FOCUS}`}
                  >
                    export@agri-indonesia.com
                  </a>
                  <div className="mt-4">
                    <a
                      href="https://wa.me/628110000000?text=Hello%20AGRI%20Export%20Team"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-11 items-center rounded-md bg-[#E2B26B] px-6 text-sm font-semibold text-[#14261C] transition-colors hover:bg-[#EBC283] ${FOCUS}`}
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