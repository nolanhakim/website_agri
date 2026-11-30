"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "../../data/agri-catalog";
import { AgriLogo } from "../AgriLogo";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

const LOCALES = [
  { value: "EN", label: "EN", name: "English" },
  { value: "ID", label: "ID", name: "Bahasa Indonesia" },
  { value: "ZH", label: "中文", name: "中文" },
] as const;

type NavKey = "about" | "business" | "media" | "career" | "contact";

const NAV_ITEMS: { key: NavKey; href: string }[] = [
  { key: "about", href: "/about" },
  { key: "business", href: "/business" },
  { key: "media", href: "/media" },
  { key: "career", href: "/career" },
];

const COPY: Record<string, Record<NavKey, string>> = {
  EN: {
    about: "About us",
    business: "Our business",
    media: "Media",
    career: "Career",
    contact: "Contact us",
  },
  ID: {
    about: "Tentang kami",
    business: "Bisnis kami",
    media: "Media",
    career: "Karier",
    contact: "Hubungi kami",
  },
  ZH: {
    about: "关于我们",
    business: "我们的业务",
    media: "媒体",
    career: "职业发展",
    contact: "联系我们",
  },
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F6B4F] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F7F2]";

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const setOpen = (v: boolean | ((prev: boolean) => boolean)) => {
    const next = typeof v === "function" ? v(open) : v;
    setOpenPath(next ? pathname : null);
  };
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[locale] ?? COPY.EN;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile panel on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenPath(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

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
      className="relative grid grid-cols-3 rounded-full bg-[#E3EAE2] p-0.5 text-[12px] font-medium"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-[#1F2D24] transition-transform duration-300 ease-out motion-reduce:transition-none"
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
          className={`relative z-10 h-7 min-w-[40px] rounded-full px-2 cursor-pointer transition-colors duration-300 ${focusRing} ${locale === value
              ? "text-[#F4F7F2]"
              : "text-[#3A4A3F] hover:text-[#1F2D24]"
            }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <header
      className={`w-full sticky top-0 z-40 bg-[#F4F7F2]/95 backdrop-blur border-b transition-shadow duration-300 ${scrolled
          ? "border-[#D5DED3] shadow-[0_6px_24px_-12px_rgba(31,45,36,0.25)]"
          : "border-transparent"
        }`}
    >
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-10 h-16 flex items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label="AGRI — home"
          className={`flex items-center shrink-0 rounded-md ${focusRing}`}
        >
          <AgriLogo variant="dark" size="md" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map(({ key, href }) => {
              const active = isActive(href);
              return (
                <li key={key}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative inline-flex items-center px-3.5 py-2 text-[14px] rounded-md transition-colors ${focusRing} ${active
                        ? "text-[#1F2D24] font-semibold"
                        : "text-[#4A5B4F] hover:text-[#1F2D24]"
                      }`}
                  >
                    {t[key]}
                    {/* leaf-shaped marker: always visible when active, grows in on hover */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-3.5 right-3.5 -bottom-0.5 h-[3px] origin-left rounded-full bg-[#5E8B6B] transition-transform duration-300 motion-reduce:transition-none ${active
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                        }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">{LanguageSwitcher}</div>

          <Link
            href="/contact"
            className={`hidden lg:inline-flex items-center h-10 px-5 rounded-full bg-[#1F2D24] text-[#F4F7F2] text-[14px] font-medium transition-colors hover:bg-[#2F5A3E] ${focusRing}`}
          >
            {t.contact}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#1F2D24] hover:bg-[#E3EAE2] cursor-pointer ${focusRing}`}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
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

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="lg:hidden border-t border-[#D5DED3] bg-[#F4F7F2]"
      >
        <nav
          aria-label="Mobile navigation"
          className="max-w-[1280px] mx-auto px-4 md:px-10 py-4"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map(({ key, href }) => {
              const active = isActive(href);
              return (
                <li key={key} className="border-b border-[#E3EAE2]">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 text-[16px] ${focusRing} ${active
                        ? "text-[#1F2D24] font-semibold"
                        : "text-[#3A4A3F]"
                      }`}
                  >
                    {t[key]}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#5E8B6B]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex items-center justify-between gap-4">
            <Link
              href="/contact"
              className={`inline-flex items-center h-11 px-6 rounded-full bg-[#1F2D24] text-[#F4F7F2] text-[15px] font-medium ${focusRing}`}
            >
              {t.contact}
            </Link>
            <div className="sm:hidden">{LanguageSwitcher}</div>
          </div>
        </nav>
      </div>
    </header>
  );
}