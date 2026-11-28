"use client";
import AddPaper from "@/app/components/AddPaper";
import PDFCard from "@/app/components/card/PDFCard";
import CascadingDropdown from "@/app/components/inputs/CascadingDropdown";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import previousYearPaperService from "@/appwrite/appwritePreviousYearPaper";
import { getPaper } from "@/store/previousPaperSlice";
import {
  ArrowPathIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

const PreviousYearPaperPage = () => {
  const [toggle, setToggle] = useState(false);
  const [previousPaper, setPreviousPaper] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedExam, setSelectedExam] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    let active = true;
    previousYearPaperService
      .getPreviousYearPaper()
      .then((paper) => {
        if (!active || !paper?.documents) return;
        setPreviousPaper(paper.documents);
        dispatch(getPaper(paper.documents));
      })
      .catch((error) => {
        console.error("Failed to fetch previous year papers:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch]);

  const uniqueSession = useMemo(
    () =>
      Array.from(
        new Set(previousPaper.map((item) => item.session).filter(Boolean))
      ),
    [previousPaper]
  );

  const uniqueClass = useMemo(
    () =>
      Array.from(
        new Set(previousPaper.map((item) => item.class).filter(Boolean))
      ),
    [previousPaper]
  );

  const uniqueExamType = useMemo(
    () =>
      Array.from(
        new Set(previousPaper.map((item) => item.examType).filter(Boolean))
      ),
    [previousPaper]
  );

  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return previousPaper.filter((item) => {
      if (selectedSession && item.session !== selectedSession) return false;
      if (selectedClass && item.class !== selectedClass) return false;
      if (selectedExam && item.examType !== selectedExam) return false;
      if (!q) return true;
      return `${item.title || ""} ${item.class || ""} ${
        item.subject || ""
      } ${item.examType || ""} ${item.session || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [
    previousPaper,
    selectedSession,
    selectedClass,
    selectedExam,
    searchQuery,
  ]);

  const hasActiveFilters = Boolean(
    selectedSession || selectedClass || selectedExam || searchQuery
  );

  const handleReset = () => {
    setSelectedClass("");
    setSelectedSession("");
    setSelectedExam("");
    setSearchQuery("");
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Academic Repository
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {toggle ? "Add Previous Year Paper" : "Question Paper Archive"}
              </h2>
              {!loading && !toggle && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <DocumentTextIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {filteredData.length}
                    {hasActiveFilters ? ` of ${previousPaper.length}` : ""}{" "}
                    {filteredData.length === 1 ? "Paper" : "Papers"}
                  </span>
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setToggle((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
              toggle
                ? "bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B]"
                : "bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] shadow-sm"
            }`}
          >
            {toggle ? (
              <>
                <XMarkIcon className="w-4 h-4" />
                <span>Cancel</span>
              </>
            ) : (
              <>
                <PlusIcon className="w-4 h-4" />
                <span>Add New Paper</span>
              </>
            )}
          </button>
        </div>

        {toggle ? (
          <AddPaper
            setPreviousPaper={setPreviousPaper}
            previousPaper={previousPaper}
            onSuccess={() => setToggle(false)}
          />
        ) : (
          <>
            {/* Filter & Search Bar */}
            <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              <div className="sm:col-span-2 lg:col-span-4">
                <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10243A] dark:text-[#C8A96B] mb-1.5">
                  Search
                </label>
                <div className="relative">
                  <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Subject, class, or exam..."
                    aria-label="Search previous year papers"
                    className="w-full pl-9 pr-8 py-2 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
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

              <div className="lg:col-span-2">
                <CascadingDropdown
                  label="Session"
                  value={selectedSession}
                  options={uniqueSession}
                  handleCategoryChange={(e) =>
                    setSelectedSession(e.target.value)
                  }
                />
              </div>

              <div className="lg:col-span-2">
                <CascadingDropdown
                  label="Class"
                  value={selectedClass}
                  options={uniqueClass}
                  handleCategoryChange={(e) => setSelectedClass(e.target.value)}
                />
              </div>

              <div className="lg:col-span-2">
                <CascadingDropdown
                  label="Exam"
                  value={selectedExam}
                  options={uniqueExamType}
                  handleCategoryChange={(e) => setSelectedExam(e.target.value)}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-2">
                <button
                  type="button"
                  disabled={!hasActiveFilters}
                  onClick={handleReset}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ArrowPathIcon className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Paper Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div
                    key={item}
                    className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-4"
                  >
                    <div className="flex items-center gap-3">
                      <SkeletonBlock className="w-11 h-11 rounded-[10px]" />
                      <div className="space-y-2 flex-1">
                        <SkeletonBlock className="h-3 w-24" />
                        <SkeletonBlock className="h-4 w-3/4" />
                      </div>
                    </div>
                    <SkeletonBlock className="h-8 w-full rounded-[7px]" />
                  </div>
                ))}
              </div>
            ) : previousPaper.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-2">
                <DocumentTextIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No question papers uploaded yet.
                </p>
              </div>
            ) : filteredData.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No papers match your selected filters.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredData.map((paper) => (
                  <PDFCard
                    key={paper.$id}
                    data={paper}
                    setPreviousPaper={setPreviousPaper}
                    previousPaper={previousPaper}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default PreviousYearPaperPage;
