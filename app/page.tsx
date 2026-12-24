"use client";

import { useRef, useState } from "react";
import {
  LeafThrough,
  type LeafThroughHandle,
  type PageChangeDetail,
} from "leafthrough/react";
import { LOCALE_COPY } from "./data/agri-catalog";
import { LEAFTHROUGH_PAGES } from "./data/leafthrough-pages";
import { Navbar } from "./components/navbar";
import { Footer } from "./components/footer";
import { useLocale } from "./components/LocaleProvider";

export default function HomePage() {
  const [pageDetail, setPageDetail] = useState<PageChangeDetail | null>(null);
  const { locale, setLocale } = useLocale();
  const [showHint, setShowHint] = useState(true);
  const [hintReady, setHintReady] = useState(true);
  const magazineRef = useRef<LeafThroughHandle>(null);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handlePageChange = (detail: PageChangeDetail) => {
    setPageDetail(detail);
    if (hintTimerRef.current) {
      clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
    if (detail.visiblePages.includes(0)) {
      hintTimerRef.current = setTimeout(() => {
        setHintReady(true);
      }, 700);
    } else {
      setHintReady(false);
    }
  };

  const totalPages = 12;
  const pages = LEAFTHROUGH_PAGES[locale];

  const visible = pageDetail?.visiblePages ?? [0];
  const isAtStart = visible.includes(0);
  const isAtEnd = visible.includes(totalPages - 1);

  const pageLabel =
    visible.length > 1
      ? `${visible[0] + 1}–${visible[visible.length - 1] + 1} / ${totalPages}`
      : `${(visible[0] ?? 0) + 1} / ${totalPages}`;

  const copy = LOCALE_COPY[locale];

  return (
    <div
      dir="ltr"
      className="min-h-screen flex flex-col bg-[#F6F4EB] text-[#3E4630] relative"
    >
      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        onJumpToPage={(page) => magazineRef.current?.goTo(page)}
      />

      {/* First-Viewport Interactive Magazine Studio */}
      <section className="min-h-[calc(100vh-56px)] flex flex-col justify-between">
        {/* Main Magazine Studio Stage */}
        <main className="flex-1 w-full mx-auto flex items-center justify-center relative py-2">
          {/* Left Dismissible Instruction Card (matching reference screenshot) */}
          {showHint && isAtStart && hintReady && (
            <aside className="hidden xl:block absolute left-14 2xl:left-80 top-1/2 -translate-y-1/2 z-30 w-64 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-[#DEE5CE] shadow-[0_12px_32px_rgba(34, 43, 16,0.08)]">
              <button
                type="button"
                onClick={() => setShowHint(false)}
                aria-label="Dismiss hint"
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-[#6C745A] hover:bg-[#F0F4E4] hover:text-[#34401A] text-xs cursor-pointer"
              >
                ✕
              </button>
              <p className="text-xs font-semibold text-[#34401A] pr-5 leading-snug">
                {copy.hintTitle}
              </p>
              <p className="mt-1.5 text-[11px] text-[#6C745A] leading-relaxed">
                {copy.hintBody}
              </p>
            </aside>
          )}

          <LeafThrough
            ref={magazineRef}
            pages={pages}
            className="w-full h-[64vh] min-h-[380px] max-h-[540px] md:h-[68vh] md:max-h-[620px]"
            layout="auto"
            pageAspect={4 / 3}
            paper={{
              showThrough: 0.04,
              grainStrength: 0.06,
              inkGloss: 0.1,
              roughness: 0.8,
            }}
            label="AGRI Issue 01 magazine"
            interaction={{ keyboard: "global" }}
            onPageChange={handlePageChange}
          />
        </main>

        {/* Bottom Center Pagination Bar (Mobile & Desktop) */}
        <div className="w-full pb-5 pt-1 flex items-center justify-center z-30">
          <div className="flex items-center gap-8 px-4 py-1.5 rounded-full text-xs font-mono-tech text-[#3E4630]">
            <button
              type="button"
              onClick={() => magazineRef.current?.prev()}
              disabled={isAtStart}
              aria-label="Previous page"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-xs disabled:opacity-30 transition-all cursor-pointer disabled:cursor-default"
            >
              ←
            </button>
            <span className="min-w-[64px] text-center font-medium text-[#34401A]">
              {pageLabel}
            </span>
            <button
              type="button"
              onClick={() => magazineRef.current?.next()}
              disabled={isAtEnd}
              aria-label="Next page"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:shadow-xs disabled:opacity-30 transition-all cursor-pointer disabled:cursor-default"
            >
              →
            </button>
          </div>
        </div>
      </section>

      <Footer
        locale={locale}
        onLocaleChange={setLocale}
        onJumpToPage={(page) => magazineRef.current?.goTo(page)}
      />
    </div>
  );
}
