"use client";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import imageUploadService from "@/appwrite/imageUploadService";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import {
  MagnifyingGlassIcon,
  MagnifyingGlassPlusIcon,
  SparklesIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

export const EditorialStorySkeleton = () => (
  <div className="space-y-8">
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
      <SkeletonBlock className="h-8 w-36 rounded-full" />
      <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
    </div>
    {[1, 2].map((card) => (
      <div
        key={card}
        className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <SkeletonBlock className="h-64 w-full rounded-[10px]" />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <SkeletonBlock className="h-4 w-24" />
            <SkeletonBlock className="h-8 w-3/4" />
            <SkeletonBlock className="h-0.5 w-12" />
            <div className="space-y-2.5 pt-2">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <SkeletonBlock className="h-4 w-4/6" />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const EditorialStoryList = ({
  items = [],
  emptyMessage = "No entries published yet.",
  itemLabel = "Highlight",
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return items;
    return items.filter((item) => {
      const plainText = (item.editorContent || "").replace(/<[^>]+>/g, " ");
      return `${item.title || ""} ${plainText}`.toLowerCase().includes(query);
    });
  }, [items, searchQuery]);

  if (items.length === 0) {
    return (
      <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-2">
        <SparklesIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
        <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Slim Utility & Jump Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
            <SparklesIcon className="w-3.5 h-3.5" />
            <span>
              {items.length}{" "}
              {items.length === 1 ? itemLabel : `${itemLabel}s`}
            </span>
          </span>

          {items.length > 1 && items.length <= 5 && (
            <div className="hidden sm:flex flex-wrap items-center gap-1.5">
              {items.map((item, idx) => (
                <a
                  key={item.$id || idx}
                  href={`#story-${idx + 1}`}
                  className="px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white max-w-[200px] truncate transition-colors"
                >
                  {String(idx + 1).padStart(2, "0")} · {item.title}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${itemLabel.toLowerCase()}s...`}
            aria-label={`Search ${itemLabel.toLowerCase()}s`}
            className="w-full pl-9 pr-4 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
          <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
            No entries match &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
          >
            Clear Filter
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredItems.map((data, index) => {
            const hasImage = Boolean(data.thumbnail);
            const imageUrl = hasImage
              ? imageUploadService.getPreview(data.thumbnail).href
              : null;
            const reverseOnDesktop = index % 2 === 1;

            return (
              <article
                id={`story-${index + 1}`}
                key={data.$id}
                className="scroll-mt-24 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 lg:p-10"
              >
                <div
                  className={
                    hasImage
                      ? "grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start"
                      : ""
                  }
                >
                  {hasImage && (
                    <div
                      className={`lg:col-span-5 lg:sticky lg:top-28 ${
                        reverseOnDesktop ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: imageUrl,
                            title: data.title || "NKBGS Highlight",
                          })
                        }
                        className="group relative flex flex-col items-center w-full rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] p-2.5 transition-all duration-300 cursor-pointer"
                      >
                        <Image
                          width={1200}
                          height={900}
                          sizes="(max-width: 1024px) 100vw, 460px"
                          className="w-auto max-w-full max-h-[380px] object-contain rounded-[6px] mx-auto"
                          src={imageUrl}
                          alt={data.title || "NKBGS Campus Highlight"}
                        />
                        <span className="mt-2.5 w-full flex items-center justify-between text-[11px] font-nav font-semibold text-[#687887] dark:text-[#94A3B8] group-hover:text-[#10243A] dark:group-hover:text-[#C8A96B] px-1 transition-colors">
                          <span>View Full Photograph</span>
                          <MagnifyingGlassPlusIcon className="w-4 h-4 text-[#C8A96B]" />
                        </span>
                      </button>
                    </div>
                  )}

                  <div
                    className={
                      hasImage
                        ? `lg:col-span-7 ${
                            reverseOnDesktop ? "lg:order-1" : "lg:order-2"
                          }`
                        : ""
                    }
                  >
                    <span className="font-nav text-xs font-bold uppercase tracking-[0.18em] text-[#C8A96B]">
                      {itemLabel} {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight text-[#10243A] dark:text-white mt-1.5 leading-snug">
                      {data.title}
                    </h2>
                    <div className="w-12 h-[2px] bg-[#C8A96B] my-4" />
                    <div
                      className="text-sm sm:text-base leading-[1.8] text-[#263445] dark:text-[#E5E0D5] space-y-3 [&_p]:leading-[1.8] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_a]:text-[#B59454] [&_a]:underline [&_strong]:text-[#10243A] dark:[&_strong]:text-white"
                      dangerouslySetInnerHTML={{ __html: data.editorContent }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal for Full Image Preview */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-[#0B1C2B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-[12px] bg-white dark:bg-[#10243A] border border-[#C8A96B]/50 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10243A] border-b border-white/10">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                {lightboxImage.title}
              </h3>
              <button
                type="button"
                aria-label="Close photograph preview"
                onClick={() => setLightboxImage(null)}
                className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center max-h-[80vh]">
              <Image
                width={1600}
                height={1200}
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[72vh] w-auto object-contain rounded-[6px]"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorialStoryList;
