"use client";

import React, { useState } from "react";
import { Navbar } from "../components/navbar";
import { Footer } from "../components/footer";
import { useLocale } from "../components/LocaleProvider";
import { AboutBotanicalCollage } from "../components/EditorialArt";
import { CAREER_COPY } from "./career-data";

/*
  Palet (sama dengan halaman About dan Business)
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

export default function CareerPage() {
  const { locale, setLocale } = useLocale();
  const [activeSubTab, setActiveSubTab] = useState("life-at-agri");
  const [storyIdx, setStoryIdx] = useState(0);
  const [milestoneIdx, setMilestoneIdx] = useState(0);
  const [showRoles, setShowRoles] = useState(false);

  const t = CAREER_COPY[locale] ?? CAREER_COPY.EN;
  const activeStory = t.stories[storyIdx] ?? t.stories[0];
  const activeMilestone = t.milestones[milestoneIdx] ?? t.milestones[0];

  const scrollToSection = (id: string) => {
    setActiveSubTab(id);
    if (id === "open-roles") setShowRoles(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const offices = ["Jakarta", "Surabaya", "Semarang", "Palu"];

  return (
    <div
      dir="ltr"
      className="flex min-h-screen flex-col bg-[#F5F7EB] text-[#262F13]"
    >
      {/* Animasi hanya muncul saat orang mengganti isi, dan dimatikan bila diminta */}
      <style>{`
        @keyframes agri-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) { .agri-swap { animation: agri-swap .35s ease-out both; } }
      `}</style>

      <Navbar locale={locale} onLocaleChange={setLocale} />

      {/* Hero: kontur lahan + pintasan ke bagian halaman */}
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
            aria-label="Page sections"
            className="mt-10 flex flex-wrap gap-x-8 border-t border-white/15"
          >
            {t.subTabs.map((tab) => {
              const active = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => scrollToSection(tab.id)}
                  className={`-mt-px cursor-pointer border-t-2 py-4 text-sm transition-colors ${FOCUS} ${active
                      ? "border-[#C4DA63] font-semibold text-white"
                      : "border-transparent text-[#E2EACA] hover:text-white"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Hidup di Agri + nilai-nilai */}
      <section id="life-at-agri" className="scroll-mt-6 bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-14">
            <div className="md:col-span-7">
              <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:text-4xl">
                {t.lifeTitle}
              </h2>
              <div className="mt-5 max-w-[62ch] space-y-4">
                {t.lifeParagraphs.map((p, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-[#262F13]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="flex items-center justify-center rounded-lg bg-[#EAF0D8] p-8 md:p-12">
                <div className="w-full max-w-[17rem]">
                  <AboutBotanicalCollage />
                </div>
              </div>
            </div>
          </div>

          <ul
            id="values"
            className="mt-16 grid scroll-mt-6 gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-4"
          >
            {t.values.map((val) => (
              <li key={val.title} className="border-t-2 border-[#3C4A1C] pt-5">
                <h3 className="text-lg font-heading font-bold text-[#283213]">
                  {val.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-[#616B4B]">
                  {val.desc}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Lowongan: banner gelap, daftar peran terbuka di bawahnya */}
      <section
        id="open-roles"
        className="scroll-mt-6 bg-[#283213] py-16 text-white md:py-24"
      >
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="flex items-center gap-2 text-sm font-medium text-[#C4DA63]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#C4DA63]"
                />
                {t.bannerBadge}
              </p>
              <h2 className="mt-4 text-3xl font-heading font-bold leading-tight tracking-tight md:text-5xl">
                {t.bannerTitle}
              </h2>
              <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#E2EACA]">
                {t.bannerDesc}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  aria-expanded={showRoles}
                  aria-controls="roles-list"
                  onClick={() => setShowRoles((r) => !r)}
                  className={`inline-flex h-11 cursor-pointer items-center rounded-md bg-[#C4DA63] px-6 text-sm font-semibold text-[#283213] transition-colors hover:bg-[#D4E783] ${FOCUS}`}
                >
                  {t.bannerButtonLabel}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("life-at-agri")}
                  className={`cursor-pointer rounded text-sm font-medium text-[#E2EACA] underline underline-offset-4 hover:text-white ${FOCUS}`}
                >
                  {t.bannerLinkLabel}
                </button>
              </div>
            </div>

            <div className="md:col-span-5">
              <p className="text-lg font-heading font-semibold text-[#C4DA63]">
                1,500+ partners &amp; team
              </p>
              <ul className="mt-3 border-t border-white/15">
                {offices.map((city) => (
                  <li
                    key={city}
                    className="border-b border-white/10 py-3 text-2xl font-heading font-bold"
                  >
                    {city}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[#E2EACA]">
                Indonesian Natural Resources Export Operations
              </p>
            </div>
          </div>

          {showRoles && (
            <div
              id="roles-list"
              className="agri-swap mt-14 rounded-lg bg-white p-6 text-[#262F13] md:p-8"
            >
              <h3 className="text-xl font-heading font-bold text-[#283213]">
                {t.rolesTitle}
              </h3>
              <ul className="mt-4 border-t border-[#DDE4CB]">
                {t.roles.map((role) => (
                  <li
                    key={role.title}
                    className="flex flex-col justify-between gap-3 border-b border-[#DDE4CB] py-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="text-lg font-heading font-semibold text-[#283213]">
                        {role.title}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-x-5 gap-y-0.5 text-sm text-[#616B4B]">
                        <span>{role.location}</span>
                        <span>{role.dept}</span>
                        <span>{role.type}</span>
                      </div>
                    </div>
                    <a
                      href={`mailto:careers@agri-indonesia.com?subject=${encodeURIComponent(role.title)}`}
                      className={`inline-flex h-10 items-center justify-center self-start rounded-md bg-[#3C4A1C] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#283213] sm:self-auto ${FOCUS}`}
                    >
                      {t.applyLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Cerita tim: kutipan besar, daftar orang sebagai pemilih */}
      <section id="stories" className="scroll-mt-6 bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <h2 className="max-w-2xl text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:text-4xl">
            {t.storiesTitle}
          </h2>

          <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-14">
            <figure
              key={storyIdx}
              id="story-panel"
              role="tabpanel"
              aria-labelledby={`story-tab-${storyIdx}`}
              className="agri-swap md:col-span-7"
            >
              <blockquote className="text-2xl font-heading font-semibold leading-snug text-[#283213] md:text-3xl">
                {activeStory.quote}
              </blockquote>
              <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[#262F13]">
                {activeStory.body}
              </p>
              <figcaption className="mt-6 text-base">
                <span className="font-heading font-bold text-[#283213]">
                  {activeStory.name}
                </span>
                <span className="text-[#616B4B]">, {activeStory.role}</span>
              </figcaption>
            </figure>

            <div
              role="tablist"
              aria-label={t.storiesTitle}
              aria-orientation="vertical"
              className="border-t border-[#DDE4CB] md:col-span-5"
            >
              {t.stories.map((s, idx) => {
                const active = idx === storyIdx;
                return (
                  <button
                    key={s.name}
                    id={`story-tab-${idx}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="story-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setStoryIdx(idx)}
                    onKeyDown={(e) =>
                      onTabKeys(e, t.stories.length, storyIdx, setStoryIdx, "story")
                    }
                    className={`flex w-full cursor-pointer items-center gap-4 border-b border-l-2 border-b-[#DDE4CB] py-4 pl-4 pr-2 text-left transition-colors ${FOCUS} ${active ? "border-l-[#8AA52A]" : "border-l-transparent hover:bg-[#F5F7EB]"
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-sm font-heading font-bold ${active
                          ? "bg-[#3C4A1C] text-white"
                          : "border border-[#BDC7A2] text-[#3C4A1C]"
                        }`}
                    >
                      {s.initials}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={`block font-heading ${active
                            ? "font-bold text-[#283213]"
                            : "font-semibold text-[#3E4630]"
                          }`}
                      >
                        {s.name}
                      </span>
                      <span className="block text-sm text-[#616B4B]">
                        {s.role}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Momen penting: satu panel gelap, tab bertanda tag */}
      <section id="milestones" className="scroll-mt-6 py-16 md:py-24">
        <div className="mx-auto w-full max-w-[1200px] px-5 md:px-10">
          <div className="grid gap-4 md:grid-cols-12 md:gap-10">
            <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight text-[#283213] md:col-span-7 md:text-4xl">
              {t.milestonesTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#616B4B] md:col-span-5 md:self-end">
              {t.milestonesSubtitle}
            </p>
          </div>

          <div className="mt-10 rounded-lg bg-[#283213] p-6 text-white md:p-12">
            <div
              key={milestoneIdx}
              id="milestone-panel"
              role="tabpanel"
              aria-labelledby={`milestone-tab-${milestoneIdx}`}
              className="agri-swap min-h-[180px] max-w-2xl"
            >
              <h3 className="text-2xl font-heading font-bold leading-tight md:text-4xl">
                {activeMilestone.caption}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#E2EACA]">
                {activeMilestone.desc}
              </p>
            </div>

            <div className="mt-10 overflow-x-auto">
              <div
                role="tablist"
                aria-label={t.milestonesTitle}
                className="grid min-w-[420px] gap-3"
                style={{
                  gridTemplateColumns: `repeat(${t.milestones.length}, minmax(0, 1fr))`,
                }}
              >
                {t.milestones.map((m, idx) => {
                  const active = idx === milestoneIdx;
                  return (
                    <button
                      key={m.caption}
                      id={`milestone-tab-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-controls="milestone-panel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => setMilestoneIdx(idx)}
                      onKeyDown={(e) =>
                        onTabKeys(
                          e,
                          t.milestones.length,
                          milestoneIdx,
                          setMilestoneIdx,
                          "milestone"
                        )
                      }
                      className={`cursor-pointer rounded text-left ${FOCUS}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-[3px] w-full transition-colors ${active ? "bg-[#C4DA63]" : "bg-white/25"
                          }`}
                      />
                      <span
                        className={`mt-3 block text-sm ${active ? "font-semibold text-white" : "text-white/65"
                          }`}
                      >
                        {m.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer locale={locale} onLocaleChange={setLocale} />
    </div>
  );
}