"use client";
import Link from "next/link";
import React, { memo, useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import NavLinks from "./NavLinks";
import ThemeToggle from "../ThemeToggle";
import logo from "../../../../../public/logo.png";
import { IoClose, IoMenu } from "react-icons/io5";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHomeActive = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-[#10243A] text-white transition-shadow duration-[250ms] ${
        scrolled
          ? "shadow-[0_10px_30px_rgba(11,28,43,0.35)] border-b border-[#C8A96B]/30"
          : "border-b border-[#C8A96B]/20"
      }`}
    >
      <nav className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[56px] md:h-[72px] lg:h-[96px] flex items-center justify-between gap-4">
        {/* School Logo & Wordmark */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 shrink-0 rounded-full bg-white p-1 border border-[#C8A96B]/70 shadow-sm">
            <Image
              alt="NKBGS Logo"
              src={logo}
              fill
              priority
              sizes="56px"
              className="object-contain p-0.5 transition-transform duration-[250ms] group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-sm sm:text-base md:text-lg lg:text-xl font-semibold tracking-wide text-white whitespace-nowrap">
              N.K. Bagrodia Global School
            </span>
            <span className="hidden sm:block font-nav text-[10px] lg:text-[11px] font-medium text-[#C8A96B] tracking-[0.18em] uppercase mt-0.5">
              Sector-17, Dwarka • New Delhi
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          <ul className="flex items-center gap-1 font-nav">
            <li>
              <Link
                href="/"
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-[250ms] whitespace-nowrap ${
                  isHomeActive
                    ? "text-[#C8A96B]"
                    : "text-white/90 hover:text-[#C8A96B]"
                }`}
              >
                Home
                {isHomeActive && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[#C8A96B]" />
                )}
              </Link>
            </li>
            <NavLinks mode="desktop" />
          </ul>

          <ThemeToggle className="ml-2" />

          <Link
            href="/admissionEnquiry"
            className="ml-2 inline-flex items-center justify-center px-5 py-2.5 rounded-[8px] font-nav text-xs xl:text-sm font-semibold text-[#10243A] bg-[#C8A96B] hover:bg-[#B59454] transition-all duration-[250ms] whitespace-nowrap shrink-0"
          >
            Admissions
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-9 h-9 rounded-[8px] border border-[#C8A96B]/40 text-white hover:text-[#C8A96B] hover:bg-[#193452] transition-colors duration-[250ms]"
          >
            {open ? <IoClose className="w-5 h-5" /> : <IoMenu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[56px] md:top-[72px] z-40 transition-all duration-300 ${
          open ? "pointer-events-auto visible" : "pointer-events-none invisible"
        }`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 top-[56px] md:top-[72px] bg-[#0B1C2B]/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          className={`relative w-[86%] max-w-sm h-[calc(100vh-56px)] md:h-[calc(100vh-72px)] bg-[#10243A] text-white shadow-2xl border-r border-[#C8A96B]/25 overflow-y-auto transition-transform duration-300 ease-out flex flex-col justify-between ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <ul className="p-4 space-y-1 font-nav">
            <li>
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-[8px] text-sm font-semibold transition-colors ${
                  isHomeActive
                    ? "bg-[#193452] text-[#C8A96B] border-l-2 border-[#C8A96B]"
                    : "text-white hover:bg-[#193452]/70 hover:text-[#C8A96B]"
                }`}
              >
                Home
              </Link>
            </li>
            <NavLinks mode="mobile" open={open} setOpen={setOpen} />
          </ul>

          <div className="p-4 border-t border-[#C8A96B]/20 bg-[#0B1C2B] space-y-2.5 font-nav">
            <Link
              href="/admissionEnquiry"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-[8px] text-sm font-semibold text-[#10243A] bg-[#C8A96B] hover:bg-[#B59454] transition-colors duration-[250ms]"
            >
              Admission Enquiry
            </Link>
            <Link
              href="https://nkbglobal.entab.info"
              target="_blank"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2 rounded-[8px] text-xs font-semibold text-white border border-[#C8A96B]/60 hover:bg-[#10243A] transition-colors duration-[250ms]"
            >
              ERP Parent Portal
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
};

export default memo(Navbar);
