import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ChevronRightIcon, HomeIcon } from "@heroicons/react/24/outline";

const PageHeader = ({ eyebrow, title, subtitle }) => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#FAF8F3] to-[#F7F4EC] dark:from-[#132942] dark:via-[#0F2237] dark:to-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D]">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#C8A96B]/15 dark:bg-[#C8A96B]/10 blur-3xl"
      />
      {/* Subtle Architectural Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(200, 169, 107, 0.35) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-11 flex items-center justify-between gap-8">
        <div className="max-w-3xl">
          {/* Breadcrumb & Eyebrow */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 mb-3.5"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-nav text-xs font-medium text-[#687887] dark:text-[#94A3B8] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            {eyebrow && (
              <>
                <ChevronRightIcon className="w-3 h-3 text-[#C8A96B]" />
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#10243A]/5 dark:bg-[#C8A96B]/15 border border-[#C8A96B]/40 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9A7A3A] dark:text-[#C8A96B]">
                  {eyebrow}
                </span>
              </>
            )}
          </nav>

          {/* Page Title */}
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#10243A] dark:text-white tracking-tight leading-[1.15]">
            {title}
          </h1>

          {/* Gold Accent Rule */}
          <div className="w-12 h-[2.5px] bg-[#C8A96B] mt-3.5" />

          {/* Subtitle */}
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#526273] dark:text-[#CBD5E1] leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Subtle Institutional Crest Watermark on Desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center shrink-0 relative w-32 h-32 rounded-full border border-[#C8A96B]/25 bg-white/50 dark:bg-[#10243A]/40 p-4 shadow-inner select-none pointer-events-none"
        >
          <div className="relative w-full h-full opacity-[0.22] dark:opacity-[0.25] grayscale-[20%]">
            <Image
              src="/logo.png"
              alt=""
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHeader;
