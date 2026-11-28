"use client";
import ThemeToggle from "@/app/components/client/ThemeToggle";
import { ArrowLeftIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/logo.png";

export const ADMIN_INPUT_CLASS =
  "w-full pl-10 pr-10 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

export const ADMIN_LABEL_CLASS =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]";

export const ADMIN_SUBMIT_BUTTON_CLASS =
  "w-full inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#10243A] hover:bg-[#0B1C2B] dark:bg-[#C8A96B] dark:hover:bg-[#B59454] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 px-5 py-3 font-nav text-sm font-semibold shadow-sm transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer";

const AdminAuthShell = ({
  asideTitle = "Campus & Content Management",
  asideDescription = "Securely publish school announcements, academic circulars, event galleries, and faculty directory updates.",
  eyebrow = "Welcome Back",
  title,
  subtitle,
  backHref = "/",
  backLabel = "Back to School Website",
  children,
}) => {
  return (
    <div className="relative min-h-screen w-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] flex items-center justify-center px-4 py-10 sm:px-6 lg:px-8 overflow-hidden transition-colors duration-200">
      {/* Subtle Ambient Gold Glow & Architectural Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#C8A96B]/15 dark:bg-[#C8A96B]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 h-96 w-96 rounded-full bg-[#10243A]/10 dark:bg-[#C8A96B]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(200, 169, 107, 0.35) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative w-full max-w-4xl">
        {/* Top Utility Strip */}
        <div className="flex items-center justify-between gap-4 mb-4 px-1">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 font-nav text-xs font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>{backLabel}</span>
          </Link>
          <ThemeToggle />
        </div>

        {/* Main Split Portal Card */}
        <div className="rounded-[16px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_20px_50px_rgba(16,36,58,0.12)] grid grid-cols-1 lg:grid-cols-12">
          {/* Left Institutional Brand Panel */}
          <div className="lg:col-span-5 bg-[#10243A] dark:bg-[#081523] text-white p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-[#C8A96B]/30">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#C8A96B]/10 blur-2xl"
            />

            <div className="relative space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="relative w-14 h-14 shrink-0 rounded-full bg-white p-1.5 border-2 border-[#C8A96B] shadow-md">
                  <Image
                    src={logo}
                    alt="N.K. Bagrodia Global School Crest"
                    fill
                    priority
                    sizes="56px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Administrative Portal
                  </span>
                  <h2 className="font-serif text-lg font-bold text-white leading-snug">
                    N.K. Bagrodia Global School
                  </h2>
                </div>
              </div>

              <div className="w-12 h-[2px] bg-[#C8A96B]" />

              <div className="space-y-2.5">
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
                  {asideTitle}
                </h1>
                <p className="text-sm text-[#E5E0D5]/80 leading-relaxed">
                  {asideDescription}
                </p>
              </div>
            </div>

            <div className="relative mt-8 pt-5 border-t border-white/10 flex items-center gap-2.5 text-xs text-[#CBD5E1]">
              <ShieldCheckIcon className="w-4 h-4 text-[#C8A96B] shrink-0" />
              <span>Authorized NKBGS staff access only</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <div className="mb-7">
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                {eyebrow}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                {title}
              </h2>
              {subtitle && (
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1] mt-1">
                  {subtitle}
                </p>
              )}
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuthShell;
