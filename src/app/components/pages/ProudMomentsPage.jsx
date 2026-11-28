"use client";
import { useEffect, useMemo, useState } from "react";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import ProudMomentModal from "@/app/components/client/modals/ProudMomentModal";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import proudMomentsService from "@/appwrite/appwriteProudMoments";
import {
  CalendarDaysIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";

const formatDate = (isoDate) => {
  if (!isoDate) return "";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const getYear = (isoDate) => {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return String(parsed.getFullYear());
};

const ProudMomentsPage = () => {
  const [proud, setProud] = useState([]);
  const [toggle, setToggle] = useState(false);
  const [clickData, setClickData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    let active = true;
    proudMomentsService
      .getProudMoments()
      .then((data) => {
        if (!active || !data?.documents) return;
        const sorted = [...data.documents].sort(
          (a, b) => new Date(b.date) - new Date(a.date)
        );
        setProud(sorted);
      })
      .catch((error) => {
        console.error("Failed to fetch Proud Moments:", error);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleClick = (images) => {
    const valid = (images || []).filter(Boolean);
    if (valid.length === 0) return;
    setClickData(valid);
    setToggle(true);
  };

  const years = useMemo(() => {
    const set = new Set();
    proud.forEach((item) => {
      const yr = getYear(item.date);
      if (yr) set.add(yr);
    });
    return ["All", ...Array.from(set).sort((a, b) => Number(b) - Number(a))];
  }, [proud]);

  const filteredMoments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return proud.filter((item) => {
      if (selectedYear !== "All" && getYear(item.date) !== selectedYear) {
        return false;
      }
      if (!query) return true;
      return `${item.hostSchool || ""} ${item.eventName || ""} ${
        item.participants || ""
      } ${item.prize || ""}`
        .toLowerCase()
        .includes(query);
    });
  }, [proud, selectedYear, searchQuery]);

  return (
    <Container>
      <PageHeader
        eyebrow="Achievements"
        title="Proud Moments"
        subtitle="Inter-school laurels, competitions, and accolades earned by our students."
      />
      <ProudMomentModal
        toggle={toggle}
        setToggle={setToggle}
        clickData={clickData}
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {isLoading ? (
          <div className="space-y-6">
            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="h-9 w-36 rounded-[8px]" />
                <SkeletonBlock className="h-9 w-16 rounded-[8px]" />
                <SkeletonBlock className="h-9 w-16 rounded-[8px]" />
              </div>
              <SkeletonBlock className="h-10 w-full sm:w-72 rounded-[8px]" />
            </div>

            <div className="rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] overflow-hidden">
              <div className="bg-[#10243A] px-6 py-4 flex justify-between gap-4">
                {[1, 2, 3, 4, 5].map((col) => (
                  <SkeletonBlock key={col} darkSurface className="h-4 w-24" />
                ))}
              </div>
              <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D] p-5 space-y-4">
                {[1, 2, 3, 4, 5].map((row) => (
                  <div
                    key={row}
                    className="pt-4 first:pt-0 grid grid-cols-5 gap-4 items-center"
                  >
                    <SkeletonBlock className="h-4 w-24" />
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-full" />
                    <SkeletonBlock className="h-4 w-3/4" />
                    <SkeletonBlock className="h-8 w-24 rounded-[8px] ml-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : proud.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-12 text-center space-y-3">
            <TrophyIcon className="w-10 h-10 text-[#C8A96B] mx-auto" />
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
              No Achievements Uploaded Yet
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              Student competition accolades and laurels will appear here soon.
            </p>
          </div>
        ) : (
          <>
            {/* Summary, Year Filter & Search Toolbar */}
            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="px-3.5 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#0B1C2B] text-white flex items-center gap-2 mr-1">
                  <TrophyIcon className="w-4 h-4 text-[#C8A96B]" />
                  <span className="font-nav text-xs font-semibold">
                    {filteredMoments.length}{" "}
                    {filteredMoments.length === 1 ? "Accolade" : "Accolades"}
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Filter accolades by year"
                  className="inline-flex flex-wrap items-center gap-1.5"
                >
                  {years.map((yr) => {
                    const active = yr === selectedYear;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setSelectedYear(yr)}
                        className={`px-3 py-1.5 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          active
                            ? "bg-[#C8A96B] text-[#10243A] shadow-sm"
                            : "bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#687887] dark:text-[#CBD5E1] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                        }`}
                      >
                        {yr === "All" ? "All Years" : yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative w-full lg:w-80">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search event, host, student or prize..."
                  aria-label="Search proud moments"
                  className="w-full pl-9 pr-4 py-2 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
              </div>
            </div>

            {filteredMoments.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No achievements match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear("All");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
                  <table className="min-w-full text-sm border-collapse">
                    <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
                      <tr className="border-b border-[#C8A96B]/40">
                        <th className="text-left px-5 py-4 font-semibold w-36">
                          Date
                        </th>
                        <th className="text-left px-5 py-4 font-semibold">
                          Competition &amp; Host School / Org.
                        </th>
                        <th className="text-left px-5 py-4 font-semibold">
                          Participants
                        </th>
                        <th className="text-left px-5 py-4 font-semibold">
                          Result
                        </th>
                        <th className="text-right px-5 py-4 font-semibold w-32">
                          Gallery
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                      {filteredMoments.map((item) => {
                        const participants = (item.participants || "")
                          .split(",")
                          .map((p) => p.trim())
                          .filter(Boolean);
                        const prizes = (item.prize || "")
                          .split(",")
                          .map((p) => p.trim())
                          .filter(Boolean);

                        return (
                          <tr
                            key={item.$id || item.date}
                            onClick={
                              item.image
                                ? () => handleClick([item.image])
                                : undefined
                            }
                            className={`text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors ${
                              item.image ? "cursor-pointer" : ""
                            }`}
                          >
                            <td className="px-5 py-4 align-top whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1]">
                                <CalendarDaysIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                                {formatDate(item.date)}
                              </span>
                            </td>
                            <td className="px-5 py-4 align-top max-w-sm space-y-1">
                              <div className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug">
                                {item.eventName}
                              </div>
                              <div className="text-xs text-[#687887] dark:text-[#94A3B8]">
                                {item.hostSchool}
                              </div>
                            </td>
                            <td className="px-5 py-4 align-top">
                              <ul className="space-y-1 text-xs sm:text-sm">
                                {participants.map((name, idx) => (
                                  <li
                                    key={`${item.$id}-p-${idx}`}
                                    className="flex items-start gap-2"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
                                    <span>{name}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>
                            <td className="px-5 py-4 align-top">
                              <div className="flex flex-col items-start gap-1.5">
                                {prizes.map((p, idx) => (
                                  <span
                                    key={`${item.$id}-r-${idx}`}
                                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]"
                                  >
                                    <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                                    <span>{p}</span>
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                              {item.image ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleClick([item.image]);
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#C8A96B]/50 text-[#C8A96B] hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer"
                                >
                                  <PhotoIcon className="w-3.5 h-3.5" />
                                  <span>Photo</span>
                                </button>
                              ) : (
                                <span className="text-xs text-[#8A96A3]">
                                  —
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Card View */}
                <div className="grid grid-cols-1 gap-4 md:hidden">
                  {filteredMoments.map((item) => {
                    const participants = (item.participants || "")
                      .split(",")
                      .map((p) => p.trim())
                      .filter(Boolean);
                    const prizes = (item.prize || "")
                      .split(",")
                      .map((p) => p.trim())
                      .filter(Boolean);

                    return (
                      <div
                        key={item.$id || item.date}
                        className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_20px_rgba(16,36,58,0.06)] p-5 space-y-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-nav font-semibold text-[#C8A96B]">
                            <CalendarDaysIcon className="w-3.5 h-3.5" />
                            {formatDate(item.date)}
                          </span>
                          {item.image && (
                            <button
                              type="button"
                              onClick={() => handleClick([item.image])}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-[#10243A] text-[#C8A96B] font-nav text-[11px] font-semibold"
                            >
                              <PhotoIcon className="w-3.5 h-3.5" />
                              <span>Photo</span>
                            </button>
                          )}
                        </div>

                        <div>
                          <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
                            {item.eventName}
                          </h3>
                          <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                            {item.hostSchool}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {prizes.map((p, idx) => (
                            <span
                              key={`${item.$id}-mr-${idx}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]"
                            >
                              <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                              <span>{p}</span>
                            </span>
                          ))}
                        </div>

                        {participants.length > 0 && (
                          <div className="pt-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D]">
                            <span className="font-nav text-[11px] uppercase tracking-wider text-[#687887] dark:text-[#94A3B8] block mb-1.5">
                              Participants
                            </span>
                            <ul className="space-y-1 text-xs text-[#263445] dark:text-[#CBD5E1]">
                              {participants.map((name, idx) => (
                                <li
                                  key={`${item.$id}-mp-${idx}`}
                                  className="flex items-start gap-2"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
                                  <span>{name}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </Container>
  );
};

export default ProudMomentsPage;
