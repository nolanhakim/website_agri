"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "../../data/agri-catalog";
import { AgriLogo } from "../AgriLogo";
import { MEGA_MENU_DATA, type MenuKey } from "./mega-menu-data";

/*
  Palet (sama dengan semua halaman)
  forest  #14261C  latar gelap, teks judul
  canopy  #1F3A2A  hijau utama (tombol, penanda aktif)
  paper   #F5F7F2  latar header
  line    #D9E0D3  garis tipis
  muted   #5F6D63  teks sekunder
  resin   #B9772B  aksen, versi terang di latar gelap #E2B26B
*/

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onJumpToPage?: (pageZeroBased: number) => void;
}

const LOCALES = [
  { value: "EN", label: "EN", name: "English" },
  { value: "ID", label: "ID", name: "Bahasa Indonesia" },
  { value: "ZH", label: "中文", name: "中文" },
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
  ZH: {
    about: "关于我们",
    business: "我们的业务",
    career: "职业发展",
    contact: "联系我们",
  },
};

// Cincin fokus di atas latar header (ada offset warna kertas)
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9772B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F7F2]";

// Cincin fokus di dalam mega menu (tanpa offset)
const focusRingInner =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B9772B]";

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
      className="relative grid grid-cols-3 rounded-md bg-[#E6EDE0] p-0.5 text-[13px] font-medium"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded bg-[#1F3A2A] transition-transform duration-300 ease-out motion-reduce:transition-none"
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
              : "text-[#3D4740] hover:text-[#14261C]"
            }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b bg-[#F5F7F2]/95 backdrop-blur transition-colors duration-300 ${scrolled ? "border-[#D9E0D3]" : "border-transparent"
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
                        ? "font-semibold text-[#14261C]"
                        : "text-[#4A5A4F] hover:text-[#14261C]"
                      }`}
                  >
                    {t[key]}
                    {/* Garis amber: tampil saat aktif, tumbuh saat hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 left-3.5 right-3.5 h-0.5 origin-left bg-[#B9772B] transition-transform duration-300 motion-reduce:transition-none ${active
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
            className={`hidden h-10 cursor-pointer items-center rounded-md bg-[#1F3A2A] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#14261C] lg:inline-flex ${focusRing}`}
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
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#14261C] hover:bg-[#E6EDE0] lg:hidden ${focusRing}`}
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
        className="border-t border-[#D9E0D3] bg-[#F5F7F2] lg:hidden"
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-[1280px] px-4 py-4 md:px-10"
        >
          <ul className="border-t border-[#D9E0D3]">
            {NAV_ITEMS.map(({ key, href }) => {
              const active = isActive(href);
              return (
                <li key={key} className="border-b border-[#D9E0D3]">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-l-2 py-4 pl-4 text-[17px] ${focusRing} ${active
                        ? "border-l-[#B9772B] font-semibold text-[#14261C]"
                        : "border-l-transparent text-[#3D4740]"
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
              className={`inline-flex h-11 cursor-pointer items-center rounded-md bg-[#1F3A2A] px-6 text-[15px] font-medium text-white ${focusRing}`}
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
            className="fixed inset-0 top-16 z-30 hidden bg-[#14261C]/40 lg:block"
          />
          <div
            id="mega-menu"
            role="region"
            aria-label={megaMenu.title}
            className="absolute left-0 right-0 top-full z-40 hidden border-b border-[#D9E0D3] bg-white lg:block"
          >
            <div className="mx-auto flex min-h-[280px] w-full max-w-[1440px]">
              {/* Panel gelap di kiri */}
              <div className="relative flex w-[32%] min-w-[300px] flex-col justify-center overflow-hidden bg-[#14261C] p-10 text-white">
                <svg
                  aria-hidden="true"
                  viewBox="-320 -320 640 640"
                  className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72"
                  fill="none"
                  stroke="#8FB394"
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
                  <p className="mt-3 max-w-xs text-base leading-relaxed text-[#DCE7DD]">
                    {megaMenu.description}
                  </p>
                  <button
                    type="button"
                    onClick={handleMegaCta}
                    className={`mt-6 inline-flex h-11 cursor-pointer items-center rounded-md bg-[#E2B26B] px-6 text-sm font-semibold text-[#14261C] transition-colors hover:bg-[#EBC283] ${focusRingInner}`}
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
                  className={`absolute right-8 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-md text-[#5F6D63] transition-colors hover:bg-[#E6EDE0] hover:text-[#14261C] ${focusRingInner}`}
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
                        className={`group block w-full cursor-pointer rounded-sm border-t border-[#D9E0D3] py-5 text-left ${focusRingInner}`}
                      >
                        <span className="block text-lg font-heading font-semibold text-[#14261C]">
                          {item.label}
                        </span>
                        <span className="mt-1 block text-sm text-[#5F6D63] underline-offset-4 group-hover:text-[#14261C] group-hover:underline">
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