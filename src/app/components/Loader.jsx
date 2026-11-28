"use client";
import { SkeletonBlock, SkeletonMediaCard } from "@/app/components/ui/Skeleton";

const Loader = ({ withNavOffset = true }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className={`w-full bg-[#F7F4EC] dark:bg-[#0B1C2B] ${
        withNavOffset
          ? "min-h-[calc(100vh-6rem)] mt-14 md:mt-[4.5rem] lg:mt-[6rem]"
          : "min-h-[60vh]"
      }`}
    >
      {/* Top Champagne Gold Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] overflow-hidden pointer-events-none"
      >
        <div className="h-full w-2/5 bg-gradient-to-r from-[#B59454] via-[#E6CA8B] to-[#C8A96B] shadow-[0_0_12px_rgba(200,169,107,0.95)] animate-gold-shimmer" />
      </div>

      {/* Editorial PageHeader Skeleton */}
      <div className="w-full bg-gradient-to-b from-white via-[#FAF8F3] to-[#F7F4EC] dark:from-[#132942] dark:via-[#0F2237] dark:to-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D] py-8 sm:py-10 md:py-11">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <div className="space-y-3.5 max-w-2xl w-full">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-14 rounded-full" />
              <SkeletonBlock className="h-5 w-32 rounded-full" />
            </div>
            <SkeletonBlock className="h-9 sm:h-11 w-64 sm:w-96" />
            <div className="w-12 h-[2.5px] bg-[#C8A96B]/60" />
            <SkeletonBlock className="h-4 w-72 sm:w-[440px]" />
          </div>
          <SkeletonBlock className="hidden lg:block w-32 h-32 rounded-full shrink-0" />
        </div>
      </div>

      {/* Content Area Skeleton */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
          <SkeletonBlock className="h-8 w-36 rounded-full" />
          <SkeletonBlock className="h-9 w-full sm:w-64 rounded-[8px]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkeletonMediaCard />
          <SkeletonMediaCard />
          <SkeletonMediaCard />
        </div>
      </div>
    </div>
  );
};

export default Loader;
