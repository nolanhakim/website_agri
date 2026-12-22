"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "../../data/agri-catalog";
import { AgriLogo } from "../AgriLogo";
import { MEGA_MENU_DATA, type MenuKey } from "./mega-menu-data";

/*
  Palet (sama dengan semua halaman)
  forest  #283213  latar gelap, teks judul
  canopy  #3C4A1C  hijau utama (tombol, penanda aktif)
  paper   #F5F7EB  latar header
  line    #DDE4CB  garis tipis
  muted   #616B4B  teks sekunder
  resin   #8AA52A  aksen, versi terang di latar gelap #C4DA63
*/

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onJumpToPage?: (pageZeroBased: number) => void;
}

const LOCALES = [
  { value: "EN", label: "EN", name: "English" },
  { value: "ID", label: "ID", name: "Bahasa Indonesia" },
] as const;

type NavKey = MenuKey | "contact";

const NAV_ITEMS: { key: MenuKey; href: string }[] = [
  { key: "about", href: "/about" },
  { key: "business", href: "/business" },
  { key: "career", href: "/career" },
  { key: "contact", href: "/contact" },
];

const COPY: Record<string, Record<NavKey, string>> = {
  EN: {
    about: "About us",
    business: "Our business",
    career: "Career",
    contact: "Contact us",
  },
  ID: {
    about: "Tentang kami",
    business: "Bisnis kami",
    career: "Karier",
    contact: "Hubungi kami",
  },
};

// Cincin fokus di atas latar header (ada offset warna kertas)
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AA52A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7EB]";

// Cincin fokus di dalam mega menu (tanpa offset)
const focusRingInner =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8AA52A]";

export function Navbar({ locale, onLocaleChange, onJumpToPage }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(open) : v;
    setOpenPath(next ? pathname : null);
  };
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[locale] ?? COPY.EN;
  const megaMenu = activeMenu
    ? (MEGA_MENU_DATA[locale] ?? MEGA_MENU_DATA.EN)[activeMenu]
    : null;

  const closeAll = () => {
    setActiveMenu(null);
    setOpenPath(null);
  };

  const navigateToPage = (pageZeroBased: number) => {
    closeAll();
    if (onJumpToPage) {
      onJumpToPage(pageZeroBased);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/");
    }
  };

  const goTo = (href: string) => {
    closeAll();
    router.push(href);
  };

  const handleMegaCta = () => {
    const target = NAV_ITEMS.find((n) => n.key === activeMenu);
    if (target) {
      goTo(target.href);
      return;
    }
    if (megaMenu) navigateToPage(megaMenu.ctaPage);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tutup panel mobile atau mega menu dengan Escape
  useEffect(() => {
    if (!open && !activeMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, activeMenu]);

  const isActive = (href: string) =>
    pathname === href || pathname?.startsWith(href + "/");

  const localeIndex = Math.max(
    0,
    LOCALES.findIndex((l) => l.value === locale)
  );

  const LanguageSwitcher = (
    <div
      role="group"
      aria-label="Language"
      className="relative grid grid-cols-2 rounded-md bg-[#EAF0D8] p-0.5 text-[13px] font-medium"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/2)] rounded bg-[#3C4A1C] transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${localeIndex * 100}%)` }}
      />
      {LOCALES.map(({ value, label, name }) => (
        <button
          key={value}
          type="button"
          onClick={() => onLocaleChange(value)}
          aria-pressed={locale === value}
          aria-label={name}
          lang={value.toLowerCase()}
          className={`relative z-10 h-8 min-w-[42px] cursor-pointer rounded px-2 transition-colors duration-300 ${focusRing} ${locale === value
              ? "text-white"
              : "text-[#3E4630] hover:text-[#283213]"
            }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b bg-[#F5F7EB]/95 backdrop-blur transition-colors duration-300 ${scrolled ? "border-[#DDE4CB]" : "border-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-6 px-4 md:px-10">
        {/* Brand */}
        <Link
          href="/"
          aria-label="AGRI — home"
          className={`flex shrink-0 items-center rounded-md ${focusRing}`}
        >
          <AgriLogo variant="dark" size="md" />
        </Link>

        {/* Navigasi desktop */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ key, href }) => {
              const active = activeMenu ? activeMenu === key : isActive(href);
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMenu((prev) => (prev === key ? null : key))
                    }
                    aria-expanded={activeMenu === key}
                    aria-controls="mega-menu"
                    className={`group relative inline-flex cursor-pointer items-center rounded-md px-3.5 py-2 text-[15px] transition-colors ${focusRing} ${active
                        ? "font-semibold text-[#283213]"
                        : "text-[#505A38] hover:text-[#283213]"
                      }`}
                  >
                    {t[key]}
                    {/* Garis amber: tampil saat aktif, tumbuh saat hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-3.5 right-3.5 h-0.5 origin-left bg-[#8AA52A] transition-transform duration-300 motion-reduce:transition-none ${active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                        }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Kanan */}
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden sm:block">{LanguageSwitcher}</div>

          <button
            type="button"
            onClick={() => goTo("/contact")}
            className={`hidden h-10 cursor-pointer items-center rounded-md bg-[#3C4A1C] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#283213] lg:inline-flex ${focusRing}`}
          >
            {t.contact}
          </button>

          {/* Tombol menu mobile */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#283213] hover:bg-[#EAF0D8] lg:hidden ${focusRing}`}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Panel mobile */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-[#DDE4CB] bg-[#F5F7EB] lg:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-[1280px] px-4 py-4 md:px-10"
        >
          <ul className="border-t border-[#DDE4CB]">
            {NAV_ITEMS.map(({ key, href }) => {
              const active = isActive(href);
              return (
                <li key={key} className="border-b border-[#DDE4CB]">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-l-2 py-4 pl-4 text-[17px] ${focusRing} ${active
                        ? "border-l-[#8AA52A] font-semibold text-[#283213]"
                        : "border-l-transparent text-[#3E4630]"
                      }`}
                  >
                    {t[key]}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goTo("/contact")}
              className={`inline-flex h-11 cursor-pointer items-center rounded-md bg-[#3C4A1C] px-6 text-[15px] font-medium text-white ${focusRing}`}
            >
              {t.contact}
            </button>
            <div className="sm:hidden">{LanguageSwitcher}</div>
          </div>
        </nav>
      </div>

      {/* Mega menu desktop */}
      {megaMenu && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setActiveMenu(null)}
            className="fixed inset-0 top-16 z-30 hidden bg-[#283213]/40 lg:block"
          />
          <div
            id="mega-menu"
            role="region"
            aria-label={megaMenu.title}
            className="absolute left-0 right-0 top-full z-40 hidden border-b border-[#DDE4CB] bg-white lg:block"
          >
            <div className="mx-auto flex min-h-[280px] w-full max-w-[1440px]">
              {/* Panel gelap di kiri */}
              <div className="relative flex w-[32%] min-w-[300px] flex-col justify-center overflow-hidden bg-[#283213] p-10 text-white">
                <svg
                  aria-hidden="true"
                  viewBox="-320 -320 640 640"
                  className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72"
                  fill="none"
                  stroke="#A5C639"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                >
                  {[1, 0.78, 0.58, 0.4, 0.24].map((s, i) => (
                    <path
                      key={s}
                      vectorEffect="non-scaling-stroke"
                      transform={`rotate(${i * 9}) scale(${s})`}
                      d="M0 -300 C120 -310 260 -220 300 -90 C340 50 270 200 130 260 C-10 320 -190 290 -270 170 C-350 50 -320 -120 -210 -220 C-140 -280 -70 -295 0 -300 Z"
                    />
                  ))}
                </svg>

                <div className="relative">
                  <h2 className="text-3xl font-heading font-bold leading-tight tracking-tight">
                    {megaMenu.title}
                  </h2>
                  <p className="mt-3 max-w-xs text-base leading-relaxed text-[#E2EACA]">
                    {megaMenu.description}
                  </p>
                  <button
                    type="button"
                    onClick={handleMegaCta}
                    className={`mt-6 inline-flex h-11 cursor-pointer items-center rounded-md bg-[#C4DA63] px-6 text-sm font-semibold text-[#283213] transition-colors hover:bg-[#D4E783] ${focusRingInner}`}
                  >
                    {megaMenu.ctaLabel}
                  </button>
                </div>
              </div>

              {/* Tautan di kanan */}
              <div className="relative flex flex-1 items-center p-10 pr-24">
                <button
                  type="button"
                  onClick={() => setActiveMenu(null)}
                  aria-label="Close menu"
                  className={`absolute right-8 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#616B4B] transition-colors hover:bg-[#EAF0D8] hover:text-[#283213] ${focusRingInner}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>

                <ul className="grid w-full max-w-3xl grid-cols-2 gap-x-12">
                  {megaMenu.items.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => navigateToPage(item.page)}
                        className={`group block w-full cursor-pointer rounded-sm border-t border-[#DDE4CB] py-5 text-left ${focusRingInner}`}
                      >
                        <span className="block text-lg font-heading font-semibold text-[#283213]">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-sm text-[#616B4B] underline-offset-4 group-hover:text-[#283213] group-hover:underline">
                          {megaMenu.learnMore}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}