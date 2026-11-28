"use client";
import pdfUploadService from "@/appwrite/pdfUploadService";
import React, { useState } from "react";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import { IoDocumentTextOutline, IoOpenOutline } from "react-icons/io5";

const BackgroundWithData = ({
  heading,
  subtitle,
  sectionEyebrow,
  sectionTitle,
  para1,
  para2,
  para3,
  para4,
  aside,
  development = [],
  loading = false,
  eyebrow = "NKBGS Initiatives",
}) => {
  const [openingId, setOpeningId] = useState(null);

  const handleFilePreview = async (id, rowId) => {
    setOpeningId(rowId);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(id);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open document:", error);
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <div className="w-full">
      <PageHeader eyebrow={eyebrow} title={heading} subtitle={subtitle} />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        <section className="p-6 sm:p-10 bg-white dark:bg-[#10243A] rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] space-y-6">
          <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5">
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              {sectionEyebrow || eyebrow}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#10243A] dark:text-white mt-1">
              {sectionTitle || heading}
            </h2>
            <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
          </div>

          <div
            className={
              aside
                ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
                : ""
            }
          >
            <div
              className={`${
                aside ? "lg:col-span-8" : ""
              } space-y-5 text-sm sm:text-base leading-[1.8] text-[#263445] dark:text-[#E5E0D5]`}
            >
              <div>{para1}</div>
              {para2 && <div>{para2}</div>}
              {para3 && <div>{para3}</div>}
              {para4 && <div>{para4}</div>}
            </div>

            {aside && <aside className="lg:col-span-4">{aside}</aside>}
          </div>
        </section>

        {loading ? (
          <div className="bg-white dark:bg-[#10243A] rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
              <SkeletonBlock className="h-7 w-56" />
              <SkeletonBlock className="h-5 w-28 rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((card) => (
                <SkeletonBlock key={card} className="h-20 w-full rounded-[10px]" />
              ))}
            </div>
          </div>
        ) : (
          development.length !== 0 && (
            <section className="bg-white dark:bg-[#10243A] rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E5E0D5] dark:border-[#1E354D]">
                <div>
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                    Archive &amp; Resources
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-0.5">
                    Publications &amp; Circulars
                  </h2>
                </div>
                <span className="font-nav text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
                  {development.length}{" "}
                  {development.length === 1 ? "Document" : "Documents"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {development?.map((data, index) => {
                  const rowId = data.$id || `${index}`;
                  const isOpening = openingId === rowId;
                  return (
                    <button
                      key={rowId}
                      type="button"
                      disabled={isOpening}
                      onClick={() => handleFilePreview(data.link, rowId)}
                      className="group flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-all duration-[250ms] text-left cursor-pointer disabled:opacity-60"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="shrink-0 w-10 h-10 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center">
                          <IoDocumentTextOutline className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#687887] dark:text-[#8A96A3]">
                            #{String(index + 1).padStart(2, "0")}
                            {data.date
                              ? ` • ${data.date
                                  .split("T")[0]
                                  .split("-")
                                  .reverse()
                                  .join("-")}`
                              : ""}
                          </p>
                          <p className="text-sm font-semibold text-[#10243A] dark:text-white group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] truncate transition-colors mt-0.5">
                            {isOpening
                              ? "Opening PDF..."
                              : data.name?.split(".")[0]}
                          </p>
                        </div>
                      </div>
                      <IoOpenOutline className="w-4 h-4 shrink-0 text-[#C8A96B]" />
                    </button>
                  );
                })}
              </div>
            </section>
          )
        )}
      </div>
    </div>
  );
};

export default BackgroundWithData;
