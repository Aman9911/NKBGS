import { SkeletonBlock } from "@/app/components/ui/Skeleton";

const Loading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      className="min-h-screen w-full bg-[#F7F4EC] dark:bg-[#0B1C2B]"
    >
      {/* Top gold shimmer progress indicator */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[100] h-[3px] overflow-hidden pointer-events-none"
      >
        <div className="h-full w-2/5 bg-gradient-to-r from-[#B59454] via-[#E6CA8B] to-[#C8A96B] shadow-[0_0_12px_rgba(200,169,107,0.95)] animate-gold-shimmer" />
      </div>

      {/* PageHeader Skeleton */}
      <div className="bg-[#10243A] dark:bg-[#081523] pt-28 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#C8A96B]/30">
        <div className="max-w-[1280px] mx-auto space-y-3">
          <SkeletonBlock darkSurface className="h-3.5 w-32" />
          <SkeletonBlock darkSurface className="h-10 w-72 sm:w-96" />
          <SkeletonBlock darkSurface className="h-4 w-full max-w-xl" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-10 space-y-5">
          <SkeletonBlock className="h-3.5 w-28" />
          <SkeletonBlock className="h-8 w-64" />
          <div className="w-12 h-[2px] bg-[#C8A96B]/60" />
          <SkeletonBlock className="h-4 w-full" />
          <SkeletonBlock className="h-4 w-11/12" />
          <SkeletonBlock className="h-4 w-4/5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3"
            >
              <SkeletonBlock className="aspect-[4/3] w-full rounded-[8px]" />
              <SkeletonBlock className="h-5 w-3/4" />
              <SkeletonBlock className="h-3.5 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loading;
