import Image from "next/image";
import React, { memo } from "react";
import imageUploadService from "@/appwrite/imageUploadService";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { IoArrowForward } from "react-icons/io5";

const Message = ({
  heading,
  content,
  pic,
  writer,
  color,
  showCampusImage = false,
}) => {
  return (
    <div className="relative" data-aos="fade-up">
      <div
        className={`rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-10 lg:p-12 ${
          color ? color : "bg-white dark:bg-[#10243A]"
        }`}
      >
        <div
          className={
            showCampusImage
              ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              : ""
          }
        >
          {showCampusImage && (
            <div className="lg:col-span-5">
              <div className="relative p-2.5 bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px]">
                  <Image
                    src="/images/heroBanner/building.png"
                    alt="N.K. Bagrodia Global School Campus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                    Dwarka Campus
                  </span>
                  <span className="font-nav text-xs text-[#687887] dark:text-[#8A96A3]">
                    Est. Seth Sagarmal Bagrodia Trust
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className={showCampusImage ? "lg:col-span-7" : ""}>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-7 bg-[#C8A96B]" />
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                About Our Institution
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[38px] font-semibold text-[#10243A] dark:text-white tracking-tight leading-tight mb-5">
              {heading}
            </h2>

            {pic && (
              <div className="sm:float-right sm:ml-6 mb-4 w-full sm:w-[220px] rounded-[12px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D] bg-[#F7F4EC] dark:bg-[#0B1C2B]">
                <div className="relative w-full h-[240px]">
                  <Image
                    src={imageUploadService.getPreview(pic).href}
                    fill
                    sizes="220px"
                    alt={writer || heading}
                    className="object-cover"
                  />
                </div>
                {writer && (
                  <p className="py-2 px-3 text-center font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    {writer}
                  </p>
                )}
              </div>
            )}

            <div
              className="text-sm sm:text-base leading-[1.8] text-[#263445] dark:text-[#E5E0D5] space-y-3"
              dangerouslySetInnerHTML={{ __html: content }}
            />

            <div className="mt-8 pt-6 border-t border-[#E5E0D5] dark:border-[#1E354D] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-[6px] font-nav text-xs font-semibold bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#C8A96B]/30">
                  CBSE Affiliated
                </span>
                <span className="px-3 py-1 rounded-[6px] font-nav text-xs font-semibold bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#C8A96B]/30">
                  Global Curriculum
                </span>
                <span className="px-3 py-1 rounded-[6px] font-nav text-xs font-semibold bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#C8A96B]/30">
                  Value-Based Learning
                </span>
              </div>

              <LuxuryButton href="/ourVision" variant="secondary">
                Our Vision &amp; Mission
                <IoArrowForward className="w-4 h-4" />
              </LuxuryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Message);
