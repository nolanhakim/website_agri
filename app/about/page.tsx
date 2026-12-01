"use client";

import React, { useState } from "react";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useLocale } from "../components/LocaleProvider";
import { ABOUT_COPY } from "./about-data";

/*
  Palet
  forest  #14261C  latar gelap, teks judul
  canopy  #1F3A2A  hijau utama (tombol aktif, monogram)
  moss    #5C7A55  hijau sekunder
  paper   #F5F7F2  latar halaman
  line    #D9E0D3  garis tipis
  ink     #1E2A22  teks isi
  muted   #5F6D63  teks sekunder
  resin   #B9772B  aksen (getah / bara), versi terang di latar gelap #E2B26B
*/

const FOCUS =
  "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9772B]";

type Person = { name: string; initials: string; role: string };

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

function RosterGroup({
  title,
  people,
  filled,
}: {
  title: string;
  people: Person[];
  filled: boolean;
}) {
  return (
    <div>
      <h3 className="text-lg font-heading font-semibold text-[#1F3A2A]">
        {title}
      </h3>
      <ul className="mt-4 grid gap-x-10 border-t border-[#D9E0D3] sm:grid-cols-2">
        {people.map((p) => (
          <li
            key={p.name}
            className="flex items-center gap-4 border-b border-[#D9E0D3] py-4"
          >
            <span
              aria-hidden="true"
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-sm font-heading font-bold ${filled
                  ? "bg-[#1F3A2A] text-white"
                  : "border border-[#B5C3B3] text-[#1F3A2A]"
                }`}
            >
              {p.initials}
            </span>
            <span className="min-w-0">
              <span className="block font-heading font-semibold text-[#14261C]">
                {p.name}
              </span>
              <span className="block text-sm text-[#5F6D63]">{p.role}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AboutPage() {
  const { locale, setLocale } = useLocale();
  const [storyIdx, setStoryIdx] = useState(0);
  const [activeTechId, setActiveTechId] = useState("distillation");
  const [activeFacilityId, setActiveFacilityId] = useState("briquette-plant");

  const t = ABOUT_COPY[locale] ?? ABOUT_COPY.EN;
  const activeStory = t.milestones[storyIdx] ?? t.milestones[0];
  const activeTech =
    t.platforms.find((p) => p.id === activeTechId) ?? t.platforms[0];
  const activeFacility =
    t.facilities.find((f) => f.id === activeFacilityId) ?? t.facilities[0];

  const milestoneCount = t.milestones.length;
  const techIdx = t.platforms.findIndex((p) => p.id === activeTech.id);
  const facilityIdx = t.facilities.findIndex((f) => f.id === activeFacility.id);

  const [featured, ...restInnovations] = t.innovations;

  const sectionNav = [
    { href: "#story", label: t.storyEyebrow },
    { href: "#board", label: t.boardEyebrow },
    { href: "#innovation", label: t.innovationEyebrow },
    { href: "#technology", label: t.techEyebrow },
    { href: "#facilities", label: t.facilitiesEyebrow },
  ];

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col bg-[#F5F7F2] text-[#1E2A22]"
    >
      {/* Animasi hanya muncul saat orang berganti tab, dan dimatikan bila diminta */}
      <style>{`
        @keyframes agri-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .agri-swap { animation: agri-swap .35s ease-out both; } }
      `}</style>

      <Navbar locale={locale} onLocaleChange={setLocale} />

      {/* Hero: garis kontur lahan */}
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

        <div className="relative mx-auto flex min-h-[340px] w-full max-w-[1200px] flex-col justify-end px-5 pb-8 pt-16 md:min-h-[440px] md:px-10">
          <h1 className="max-w-3xl text-4xl font-heading font-bold leading-[1.05] tracking-tight md:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#DCE7DD]">
            {t.heroSubtitle}
          </p>

          <nav
            aria-label="Page sections"
            className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-white/15 pt-4"
          >
            {sectionNav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`rounded text-sm text-[#DCE7DD] underline-offset-4 hover:text-white hover:underline ${FOCUS}`}
              >
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Cerita: era sebagai tipografi, garis waktu sebagai kontrol */}
      <section id="story" className="scroll-mt-6 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <h2 className="text-3xl font-heading font-bold tracking-tight text-[#14261C] md:text-4xl">
            {t.storyEyebrow}
          </h2>

          <div
            key={activeStory.id}
            id="story-panel"
            role="tabpanel"
            aria-labelledby={`story-tab-${storyIdx}`}
            className="agri-swap mt-12 grid gap-8 md:grid-cols-12 md:gap-12"
          >
            <div className="md:col-span-5">
              <div className="break-words text-6xl font-heading font-bold leading-none tracking-tight text-[#1F3A2A] md:text-8xl">
                {activeStory.era}
              </div>
            </div>
            <div className="md:col-span-7">
              <h3 className="text-2xl font-heading font-bold leading-snug text-[#14261C]">
                {activeStory.title}
              </h3>
              <div className="mt-4 max-w-[62ch] space-y-4">
                {activeStory.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#1E2A22]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Garis waktu */}
          <div className="mt-14 overflow-x-auto pb-2">
            <div
              role="tablist"
              aria-label={t.storyEyebrow}
              className="relative grid min-w-[560px]"
              style={{
                gridTemplateColumns: `repeat(${milestoneCount}, minmax(0, 1fr))`,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute top-[11px] h-px bg-[#C9D3C5]"
                style={{
                  left: `${50 / milestoneCount}%`,
                  right: `${50 / milestoneCount}%`,
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-[10px] h-0.5 bg-[#B9772B] transition-[width] duration-300 motion-reduce:transition-none"
                style={{
                  left: `${50 / milestoneCount}%`,
                  width:
                    milestoneCount > 1
                      ? `${(storyIdx / (milestoneCount - 1)) * (100 - 100 / milestoneCount)}%`
                      : "0%",
                }}
              />

              {t.milestones.map((m, idx) => {
                const active = idx === storyIdx;
                const passed = idx < storyIdx;
                return (
                  <button
                    key={m.id}
                    id={`story-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="story-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setStoryIdx(idx)}
                    onKeyDown={(e) =>
                      onTabKeys(e, milestoneCount, storyIdx, setStoryIdx, "story")
                    }
                    className={`relative flex cursor-pointer flex-col items-center gap-3 rounded px-2 text-center ${FOCUS}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 h-[22px] w-[22px] rounded-full border-2 transition-colors ${active
                          ? "border-[#B9772B] bg-[#B9772B]"
                          : passed
                            ? "border-[#1F3A2A] bg-[#1F3A2A]"
                            : "border-[#B5C3B3] bg-[#F5F7F2]"
                        }`}
                    />
                    <span
                      className={`text-sm font-semibold tabular-nums ${active ? "text-[#14261C]" : "text-[#5F6D63]"
                        }`}
                    >
                      {m.era}
                    </span>
                    <span
                      className={`text-sm ${active ? "text-[#14261C]" : "text-[#5F6D63]"
                        }`}
                    >
                      {m.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dewan: daftar nama, bukan kotak foto kosong */}
      <section
        id="board"
        className="scroll-mt-6 border-t border-[#D9E0D3] bg-white py-16 md:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 md:grid-cols-12 md:px-10">
          <h2 className="self-start text-3xl font-heading font-bold tracking-tight text-[#14261C] md:sticky md:top-8 md:col-span-4 md:text-4xl">
            {t.boardEyebrow}
          </h2>
          <div className="space-y-14 md:col-span-8">
            <RosterGroup
              title={t.commissionersTitle}
              people={t.commissioners}
              filled={false}
            />
            <RosterGroup
              title={t.directorsTitle}
              people={t.directors}
              filled
            />
          </div>
        </div>
      </section>

      {/* Inovasi: satu sorotan besar, sisanya ditumpuk */}
      <section id="innovation" className="scroll-mt-6 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid gap-4 md:grid-cols-12 md:gap-10">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#14261C] md:col-span-7 md:text-4xl">
              {t.innovationTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#5F6D63] md:col-span-5 md:self-end">
              {t.innovationSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-12">
            {featured && (
              <article className="flex min-h-[320px] flex-col justify-between rounded-lg bg-[#14261C] p-8 text-white md:col-span-7 md:p-10">
                <div className="break-words text-4xl font-heading font-bold leading-tight text-[#E2B26B] md:text-5xl">
                  {featured.metric}
                </div>
                <div className="mt-10">
                  <h3 className="text-2xl font-heading font-bold">
                    {featured.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-[#DCE7DD]">
                    {featured.desc}
                  </p>
                </div>
              </article>
            )}

            <div className="flex flex-col gap-5 md:col-span-5">
              {restInnovations.map((card) => (
                <article
                  key={card.title}
                  className="flex-1 rounded-lg border border-[#D9E0D3] bg-white p-7"
                >
                  <div className="break-words text-xl font-heading font-bold text-[#B9772B]">
                    {card.metric}
                  </div>
                  <h3 className="mt-3 text-lg font-heading font-bold text-[#14261C]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#5F6D63]">
                    {card.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teknologi: tab vertikal di kiri, penjelasan di kanan */}
      <section
        id="technology"
        className="scroll-mt-6 border-t border-[#D9E0D3] bg-white py-16 md:py-24"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid gap-4 md:grid-cols-12 md:gap-10">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#14261C] md:col-span-7 md:text-4xl">
              {t.techTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#5F6D63] md:col-span-5 md:self-end">
              {t.techSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12">
            <div
              role="tablist"
              aria-label={t.techEyebrow}
              className="grid grid-cols-2 md:col-span-4 md:grid-cols-1"
            >
              {t.platforms.map((p, idx) => {
                const active = p.id === activeTech.id;
                return (
                  <button
                    key={p.id}
                    id={`tech-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="tech-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveTechId(p.id)}
                    onKeyDown={(e) =>
                      onTabKeys(
                        e,
                        t.platforms.length,
                        techIdx,
                        (i) => setActiveTechId(t.platforms[i].id),
                        "tech"
                      )
                    }
                    className={`cursor-pointer border-b-2 px-1 py-3 text-left text-base transition-colors md:border-b-0 md:border-l-2 md:px-5 md:py-4 ${FOCUS} ${active
                        ? "border-[#B9772B] font-semibold text-[#14261C]"
                        : "border-[#D9E0D3] text-[#5F6D63] hover:text-[#14261C]"
                      }`}
                  >
                    {p.tab}
                  </button>
                );
              })}
            </div>

            <div
              key={activeTech.id}
              id="tech-panel"
              role="tabpanel"
              aria-labelledby={`tech-tab-${techIdx}`}
              className="agri-swap md:col-span-8"
            >
              <div className="break-words text-4xl font-heading font-bold leading-tight text-[#1F3A2A] md:text-5xl">
                {activeTech.badge}
              </div>
              <h3 className="mt-5 text-2xl font-heading font-bold text-[#14261C]">
                {activeTech.title}
              </h3>
              <div className="mt-4 max-w-[62ch] space-y-4">
                {activeTech.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#1E2A22]">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-8 border-t border-[#D9E0D3] pt-4 text-sm text-[#5F6D63]">
                Verified Indonesian Export Processing Standard
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas: latar gelap, nama fasilitas sebagai tab bertipografi besar */}
      <section
        id="facilities"
        className="scroll-mt-6 bg-[#14261C] py-16 text-white md:py-24"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <h2 className="max-w-2xl text-3xl font-heading font-bold leading-tight tracking-tight md:text-4xl">
            {t.facilitiesTitle}
          </h2>

          <div
            role="tablist"
            aria-label={t.facilitiesEyebrow}
            className="mt-10 flex gap-8 overflow-x-auto border-b border-white/15"
          >
            {t.facilities.map((f, idx) => {
              const active = f.id === activeFacility.id;
              return (
                <button
                  key={f.id}
                  id={`facility-tab-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="facility-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setActiveFacilityId(f.id)}
                  onKeyDown={(e) =>
                    onTabKeys(
                      e,
                      t.facilities.length,
                      facilityIdx,
                      (i) => setActiveFacilityId(t.facilities[i].id),
                      "facility"
                    )
                  }
                  className={`-mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-3 text-lg font-heading transition-colors ${FOCUS} ${active
                      ? "border-[#E2B26B] font-semibold text-white"
                      : "border-transparent text-white/65 hover:text-white"
                    }`}
                >
                  {f.tab}
                </button>
              );
            })}
          </div>

          <div
            key={activeFacility.id}
            id="facility-panel"
            role="tabpanel"
            aria-labelledby={`facility-tab-${facilityIdx}`}
            className="agri-swap mt-10 grid gap-8 md:grid-cols-12 md:gap-12"
          >
            <div className="md:col-span-5">
              <p className="text-sm text-[#E2B26B]">{activeFacility.location}</p>
              <h3 className="mt-2 text-3xl font-heading font-bold leading-tight md:text-4xl">
                {activeFacility.name}
              </h3>
            </div>

            <ul className="border-t border-white/15 md:col-span-7">
              {activeFacility.bullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 border-b border-white/10 py-4 text-base leading-relaxed text-[#E3EBE0]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#E2B26B]"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Footer locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}