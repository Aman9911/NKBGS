"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import nationalAndInternationalService from "@/appwrite/appwriteNationalAndInternational";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GlobeAltIcon,
  MagnifyingGlassIcon,
  MagnifyingGlassPlusIcon,
  SparklesIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";

const stripHtml = (html) =>
  (html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

const PROSE_CLASSES =
  "text-sm sm:text-[15px] leading-[1.75] text-[#263445] dark:text-[#E5E0D5] [&_p]:leading-[1.75] [&_p+p]:mt-2.5 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_a]:text-[#B59454] [&_a]:underline [&_strong]:text-[#10243A] dark:[&_strong]:text-white";

const NationalAndInternationalDaysPage = () => {
  const [observances, setObservances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFetchError(false);

    nationalAndInternationalService
      .getNationalAndInternational()
      .then((data) => {
        if (!active) return;
        if (data?.documents) {
          setObservances([...data.documents].reverse());
        } else {
          setObservances([]);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch National and International Days:", error);
        if (active) setFetchError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const filteredObservances = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return observances;
    return observances.filter((item) => {
      const plainText = stripHtml(item.editorContent);
      return `${item.title || ""} ${plainText}`.toLowerCase().includes(query);
    });
  }, [observances, searchQuery]);

  const activeItem =
    activeIndex !== null && filteredObservances[activeIndex]
      ? filteredObservances[activeIndex]
      : null;

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredObservances.length <= 1) return prev;
      return (prev - 1 + filteredObservances.length) % filteredObservances.length;
    });
  }, [filteredObservances.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || filteredObservances.length <= 1) return prev;
      return (prev + 1) % filteredObservances.length;
    });
  }, [filteredObservances.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, closeModal, showPrev, showNext]);

  // Balance grid columns for small collections (e.g. 2 or 4 items) to avoid awkward empty slots
  const gridLayoutClass = useMemo(() => {
    const count = filteredObservances.length;
    if (count === 1) return "grid-cols-1 max-w-4xl mx-auto";
    if (count === 2 || count === 4) {
      return "grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto";
    }
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  }, [filteredObservances.length]);

  const activePlainText = activeItem ? stripHtml(activeItem.editorContent) : "";
  const activeHasContent = activePlainText.length > 0;
  const activeImageUrl =
    activeItem && activeItem.thumbnail
      ? imageUploadService.getPreview(activeItem.thumbnail).href
      : null;

  return (
    <Container>
      <PageHeader
        eyebrow="Global Citizenship"
        title="National &amp; International Days"
        subtitle="Observances and cultural commemorations fostering awareness, unity, and civic pride."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {loading ? (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
              <SkeletonBlock className="h-8 w-40 rounded-full" />
              <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-7">
              {[1, 2].map((index) => (
                <div
                  key={index}
                  className="rounded-[14px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.05)] flex flex-col"
                >
                  <div className="p-4 bg-[#F7F4EC] dark:bg-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D]">
                    <SkeletonBlock className="h-72 w-full rounded-[8px]" />
                  </div>
                  <div className="p-6 space-y-3">
                    <SkeletonBlock className="h-3.5 w-28" />
                    <SkeletonBlock className="h-6 w-3/4" />
                    <div className="w-10 h-[2px] bg-[#C8A96B]/60" />
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : fetchError ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-4">
            <GlobeAltIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                Unable to Load Observances
              </h2>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue fetching National &amp; International Days.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReloadTick((tick) => tick + 1)}
              className="px-5 py-2.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : observances.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-2.5">
            <SparklesIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
            <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
              No Observances Published Yet
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              Cultural commemorations and national day highlights will appear here soon.
            </p>
          </div>
        ) : (
          <>
            {/* Utility & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
                  <CalendarDaysIcon className="w-3.5 h-3.5" />
                  <span>
                    {observances.length}{" "}
                    {observances.length === 1 ? "Observance" : "Observances"}
                  </span>
                </span>

                {observances.length > 1 && observances.length <= 5 && (
                  <div className="hidden sm:flex flex-wrap items-center gap-1.5">
                    {observances.map((item, idx) => (
                      <a
                        key={item.$id || idx}
                        href={`#observance-${idx + 1}`}
                        className="px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white max-w-[210px] truncate transition-colors"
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
                  placeholder="Search observances..."
                  aria-label="Search national and international days"
                  className="w-full pl-9 pr-8 py-1.5 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-[#10243A] dark:hover:text-white cursor-pointer"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {filteredObservances.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No observances match &ldquo;{searchQuery}&rdquo;.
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
              <div className={`grid ${gridLayoutClass} gap-7`}>
                {filteredObservances.map((data, index) => {
                  const hasImage = Boolean(data.thumbnail);
                  const imageUrl = hasImage
                    ? imageUploadService.getPreview(data.thumbnail).href
                    : null;
                  const plainText = stripHtml(data.editorContent);
                  const hasTextContent = plainText.length > 0;
                  const isSingleShowcase = filteredObservances.length === 1;

                  return (
                    <article
                      id={`observance-${index + 1}`}
                      key={data.$id || index}
                      className={`scroll-mt-24 group rounded-[14px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_14px_32px_rgba(16,36,58,0.12)] hover:border-[#C8A96B] hover:-translate-y-1 transition-all duration-[250ms] ${
                        isSingleShowcase && hasImage
                          ? "grid grid-cols-1 md:grid-cols-12"
                          : "flex flex-col"
                      }`}
                    >
                      {hasImage && (
                        <button
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={`View full artwork for ${data.title || "observance"}`}
                          className={`relative w-full bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96B] ${
                            isSingleShowcase
                              ? "md:col-span-6 min-h-[300px] sm:min-h-[360px] border-b md:border-b-0 md:border-r border-[#E5E0D5] dark:border-[#1E354D]"
                              : "h-[300px] sm:h-[340px] border-b border-[#E5E0D5] dark:border-[#1E354D]"
                          }`}
                        >
                          <Image
                            fill
                            sizes={
                              isSingleShowcase
                                ? "(max-width: 768px) 100vw, 450px"
                                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                            }
                            className="object-contain p-3 sm:p-4 transition-transform duration-500 group-hover:scale-[1.03]"
                            src={imageUrl}
                            alt={data.title || "National or International Day"}
                          />
                          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 font-nav text-[11px] font-semibold backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                            <MagnifyingGlassPlusIcon className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </span>
                        </button>
                      )}

                      <div
                        className={`p-6 sm:p-7 flex-1 flex flex-col ${
                          isSingleShowcase && hasImage ? "md:col-span-6 justify-center" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-nav text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8A96B]">
                            Observance {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#10243A] dark:text-white mt-1.5 leading-snug group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors">
                          {data.title}
                        </h2>

                        <div className="w-10 h-[2px] bg-[#C8A96B] my-3.5" />

                        {hasTextContent && (
                          <div
                            className={`${PROSE_CLASSES} line-clamp-4 mb-5`}
                            dangerouslySetInnerHTML={{ __html: data.editorContent }}
                          />
                        )}

                        <div className="mt-auto pt-4 border-t border-[#E5E0D5]/80 dark:border-[#1E354D] flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            className="inline-flex items-center gap-2 font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] hover:text-[#B59454] dark:hover:text-white transition-colors cursor-pointer"
                          >
                            <span>
                              {hasTextContent && plainText.length > 160
                                ? "Read Note & View Poster"
                                : hasImage
                                ? "View Full Poster"
                                : "Read Note"}
                            </span>
                            <MagnifyingGlassPlusIcon className="w-4 h-4 text-[#C8A96B]" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Observance Detail & Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title || "Observance Details"}
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-[#0B1C2B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full rounded-[14px] bg-white dark:bg-[#10243A] border border-[#C8A96B]/50 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] ${
              activeImageUrl && activeHasContent ? "max-w-5xl" : "max-w-3xl"
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#10243A] border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  Observance {String(activeIndex + 1).padStart(2, "0")} of{" "}
                  {String(filteredObservances.length).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-base sm:text-lg font-semibold text-white truncate">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {filteredObservances.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous observance"
                      onClick={showPrev}
                      className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronLeftIcon className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next observance"
                      onClick={showNext}
                      className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <ChevronRightIcon className="w-5 h-5" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  aria-label="Close observance preview"
                  onClick={closeModal}
                  className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div
              className={`overflow-y-auto ${
                activeImageUrl && activeHasContent
                  ? "grid grid-cols-1 lg:grid-cols-12"
                  : ""
              }`}
            >
              {activeImageUrl && (
                <div
                  className={`p-4 sm:p-6 bg-[#F7F4EC] dark:bg-[#0B1C2B] flex items-center justify-center ${
                    activeHasContent
                      ? "lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#E5E0D5] dark:border-[#1E354D]"
                      : ""
                  }`}
                >
                  <Image
                    width={1600}
                    height={1200}
                    src={activeImageUrl}
                    alt={activeItem.title || "Observance poster"}
                    className="max-h-[70vh] w-auto max-w-full object-contain rounded-[8px] shadow-sm"
                  />
                </div>
              )}

              {activeHasContent && (
                <div
                  className={`p-6 sm:p-8 space-y-4 ${
                    activeImageUrl ? "lg:col-span-5" : ""
                  }`}
                >
                  <div>
                    <span className="font-nav text-[11px] font-bold uppercase tracking-[0.18em] text-[#C8A96B]">
                      Commemoration Note
                    </span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-1">
                      {activeItem.title}
                    </h4>
                    <div className="w-10 h-[2px] bg-[#C8A96B] mt-3" />
                  </div>
                  <div
                    className={PROSE_CLASSES}
                    dangerouslySetInnerHTML={{ __html: activeItem.editorContent }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default NationalAndInternationalDaysPage;
