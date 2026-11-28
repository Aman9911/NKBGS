import LuxuryButton from "./components/ui/LuxuryButton";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[#F7F4EC] dark:bg-[#0B1C2B]">
      <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B] mb-3">
        Error 404
      </span>
      <h1 className="font-serif sm:text-5xl text-3xl font-semibold text-[#10243A] dark:text-white">
        Page Not Found
      </h1>
      <div className="w-12 h-[2px] bg-[#C8A96B] my-4" />
      <p className="max-w-md text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1] mb-6">
        The page you are looking for could not be found or may have been moved.
      </p>
      <LuxuryButton href="/" variant="primary">
        Return to Home
      </LuxuryButton>
    </div>
  );
}
