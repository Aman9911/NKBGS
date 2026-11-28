import Image from "next/image";
import Link from "next/link";
import React, { memo } from "react";
import imageUploadService from "@/appwrite/imageUploadService";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { IoArrowForward, IoCheckmarkCircleOutline, IoGlobeOutline } from "react-icons/io5";

const HIGHLIGHTS = [
  "Safe & Supervised Environment",
  "Modern Learning Equipment",
  "Student-Centric Design",
];

const InfrastructureFullPage = ({
  heading,
  content,
  pic,
  allFacilities = [],
}) => {
  const otherFacilities = allFacilities.filter(
    (item) => item.title?.toLowerCase() !== heading?.toLowerCase()
  );

  return (
    <div className="w-full">
      <PageHeader
        eyebrow="Campus & Facilities"
        title={heading}
        subtitle="World-class learning spaces designed for curiosity, safety, and academic excellence at N.K. Bagrodia Global School."
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* Facility Quick-Switcher Pills */}
        {allFacilities.length > 1 && (
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-2 bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] p-2 shadow-[0_6px_24px_rgba(16,36,58,0.05)]">
              {allFacilities.map((facility) => {
                const isActive =
                  facility.title?.toLowerCase() === heading?.toLowerCase();
                return (
                  <Link
                    key={facility.$id}
                    href={`/infrastructure/${facility.title.split(" ").join("_")}`}
                    className={`py-2 px-4 rounded-[8px] font-nav text-xs sm:text-sm transition-all duration-[250ms] ${
                      isActive
                        ? "font-semibold bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]"
                        : "font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-[#C8A96B] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                    }`}
                  >
                    {facility.title}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* 12-Column Editorial Facility Showcase */}
        <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Framed Facility Photograph */}
            {pic && (
              <div className="lg:col-span-6">
                <div className="p-2.5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]">
                  <div className="relative w-full aspect-[16/11] overflow-hidden rounded-[8px] bg-[#10243A]">
                    <Image
                      src={imageUploadService.getPreview(pic).href}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt={heading || "Campus Infrastructure"}
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 px-1 flex items-center justify-between">
                    <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                      {heading}
                    </span>
                    <span className="font-nav text-xs text-[#687887] dark:text-[#8A96A3]">
                      NKBGS Dwarka Campus
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Editorial Facility Overview */}
            <div className={pic ? "lg:col-span-6 space-y-5" : "lg:col-span-12 space-y-5"}>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="h-[1px] w-7 bg-[#C8A96B]" />
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Facility Overview
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
                  {heading}
                </h2>
                <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
              </div>

              <div
                className="text-sm sm:text-base leading-[1.85] text-[#263445] dark:text-[#E5E0D5] space-y-3"
                dangerouslySetInnerHTML={{ __html: content }}
              />

              <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 px-3 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]"
                  >
                    <IoCheckmarkCircleOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                    <span className="font-nav text-xs font-semibold text-[#10243A] dark:text-[#E5E0D5]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Explore Other Facilities */}
        {otherFacilities.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Continue Exploring
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                  Other Campus Facilities
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherFacilities.slice(0, 3).map((facility) => (
                <Link
                  key={facility.$id}
                  href={`/infrastructure/${facility.title.split(" ").join("_")}`}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:border-[#C8A96B] transition-all duration-[250ms] hover:-translate-y-1"
                >
                  <Image
                    src={imageUploadService.getPreview(facility.thumbnail).href}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(16,36,58,0.08) 0%, rgba(16,36,58,0.88) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                        Campus Facility
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-white uppercase mt-0.5">
                        {facility.title}
                      </h3>
                    </div>
                    <span className="w-8 h-8 rounded-full border border-[#C8A96B]/60 bg-[#10243A]/85 text-[#C8A96B] flex items-center justify-center group-hover:bg-[#C8A96B] group-hover:text-[#10243A] transition-colors">
                      <IoArrowForward className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Campus Tour & Admissions Callout */}
        <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Experience Our Campus
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
              Take a 360° Virtual Campus Tour
            </h2>
            <p className="text-sm text-[#E5E0D5]/80 mt-1">
              Walk through our smart classrooms, labs, and campus grounds interactively, or schedule an in-person visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LuxuryButton
              href="https://momento360.com/e/uc/b4b40370ae534336a5ab12c681f858eb?utm_campaign=embed&utm_source=other&size=medium&display-plan=true"
              target="_blank"
              variant="primary"
            >
              <IoGlobeOutline className="w-4 h-4" />
              360° Campus Tour
            </LuxuryButton>
            <LuxuryButton href="/admissionEnquiry" variant="secondaryDark">
              Admission Enquiry
            </LuxuryButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(InfrastructureFullPage);
