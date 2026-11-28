"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import vacancyService from "@/appwrite/appwriteVacancy";
import {
  ArrowDownTrayIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CheckIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
  SparklesIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const RECRUITMENT_EMAIL = "nkbglobalschool@gmail.com";

const APPLICATION_STEPS = [
  {
    code: "01",
    title: "Download Application Form",
    desc: "Save and fill out the official NKBGS Job Application Form (PDF).",
  },
  {
    code: "02",
    title: "Prepare Your Resume",
    desc: "Attach your updated CV highlighting qualifications and experience.",
  },
  {
    code: "03",
    title: "Email Recruitment Desk",
    desc: `Send your completed form and resume to ${RECRUITMENT_EMAIL}.`,
  },
];

const VacancyPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setFetchError(false);

    vacancyService
      .getVacancy()
      .then((data) => {
        if (!active) return;
        setPosts(data?.documents || []);
      })
      .catch((error) => {
        console.error("Failed to fetch vacancies:", error);
        if (active) setFetchError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((item) =>
      `${item.post || ""} ${item.description || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [posts, searchQuery]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECRUITMENT_EMAIL);
      setCopiedEmail(true);
      toast.success("Email address copied", { position: "top-right" });
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      toast.error("Unable to copy email address", { position: "top-right" });
    }
  };

  return (
    <Container>
      <PageHeader
        eyebrow="Careers at NKBGS"
        title="Faculty &amp; Staff Vacancies"
        subtitle="Join an inspiring community of educators committed to excellence."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Open Positions */}
          <div className="lg:col-span-8 space-y-6">
            {/* Utility & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs font-semibold inline-flex items-center gap-1.5 border border-[#C8A96B]/40">
                  <BriefcaseIcon className="w-3.5 h-3.5" />
                  <span>
                    {loading
                      ? "Loading Openings..."
                      : `${posts.length} ${
                          posts.length === 1 ? "Open Position" : "Open Positions"
                        }`}
                  </span>
                </span>
              </div>

              {!loading && !fetchError && posts.length > 1 && (
                <div className="relative w-full sm:w-72 shrink-0">
                  <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search role or eligibility..."
                    aria-label="Search open vacancies"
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
              )}
            </div>

            {/* Positions List */}
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <SkeletonBlock className="h-9 w-9 rounded-[8px]" />
                      <SkeletonBlock className="h-4 w-28" />
                    </div>
                    <SkeletonBlock className="h-6 w-1/2" />
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-3/4" />
                  </div>
                ))}
              </div>
            ) : fetchError ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-4">
                <BriefcaseIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
                <div className="space-y-1">
                  <h2 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                    Unable to Load Current Openings
                  </h2>
                  <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                    There was a network issue fetching faculty and staff vacancies.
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
            ) : posts.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-2.5">
                <SparklesIcon className="w-9 h-9 text-[#C8A96B] mx-auto" />
                <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white">
                  No Open Positions Right Now
                </h2>
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1] max-w-md mx-auto">
                  Check back soon, or email your resume and completed application
                  form for future opportunities at NKBGS.
                </p>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No openings match &ldquo;{searchQuery}&rdquo;.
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
              <div className="space-y-4">
                {filteredPosts.map((post, index) => {
                  const mailtoHref = `mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent(
                    `Application for ${post.post || "Faculty Position"}`
                  )}`;

                  return (
                    <article
                      key={post.$id || index}
                      className="group rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:border-[#C8A96B] hover:shadow-[0_12px_28px_rgba(16,36,58,0.1)] transition-all duration-[250ms] p-6 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-bold flex items-center justify-center shrink-0">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                            Open Position
                          </span>
                        </div>

                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] hover:bg-[#10243A] hover:text-[#C8A96B] dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-all duration-200"
                        >
                          <EnvelopeIcon className="w-3.5 h-3.5" />
                          <span>Apply via Email</span>
                        </a>
                      </div>

                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white leading-snug group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors">
                        {post.post}
                      </h2>

                      <div className="w-10 h-[2px] bg-[#C8A96B] my-3" />

                      <p className="text-sm sm:text-[15px] leading-[1.75] text-[#263445] dark:text-[#CBD5E1]">
                        {post.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Application Guide & Form Download */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#C8A96B]/40 shadow-[0_10px_30px_rgba(11,28,43,0.14)] p-6 sm:p-7 text-white space-y-5">
              <div>
                <div className="flex items-center gap-2 text-[#C8A96B]">
                  <BriefcaseIcon className="w-4 h-4" />
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em]">
                    How to Apply
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-bold text-white mt-1.5">
                  Application Process
                </h2>
                <div className="w-10 h-[2px] bg-[#C8A96B] mt-3" />
              </div>

              <div className="space-y-3">
                {APPLICATION_STEPS.map((step) => (
                  <div
                    key={step.code}
                    className="rounded-[8px] bg-white/5 border border-white/10 p-3.5 space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-nav text-xs font-bold text-[#C8A96B]">
                        {step.code}
                      </span>
                      <h3 className="font-serif text-sm font-bold text-white">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#CBD5E1] leading-relaxed break-words">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href="/images/JobApplication.pdf"
                  download="JobApplication.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs sm:text-sm font-semibold transition-colors duration-200"
                >
                  <ArrowDownTrayIcon className="w-4 h-4 shrink-0" />
                  <span>Download Job Application Form</span>
                </a>

                <div className="rounded-[8px] bg-white/5 border border-white/15 p-3.5 space-y-2">
                  <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                    Recruitment Email
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${RECRUITMENT_EMAIL}`}
                      className="text-sm font-medium text-white hover:text-[#C8A96B] transition-colors truncate"
                    >
                      {RECRUITMENT_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy recruitment email address"
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-white/10 hover:bg-white/20 text-[11px] font-nav font-semibold text-[#C8A96B] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <CheckIcon className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <ClipboardDocumentIcon className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
                <UserGroupIcon className="w-4 h-4" />
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Our Educators
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                Explore the departments, leadership, and mentors who make up the
                N.K. Bagrodia Global School community.
              </p>
              <Link
                href="/nkbgsFamily"
                className="inline-flex items-center gap-1.5 font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] hover:text-[#B59454] dark:hover:text-white transition-colors"
              >
                <span>Meet NKBGS Family</span>
                <ArrowRightIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </Container>
  );
};

export default VacancyPage;
