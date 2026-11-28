"use client";
import CbseResultForm from "@/app/components/CbseResultForm";
import ResultTable from "@/app/components/ResultTable";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import cbseResultClassXService from "@/appwrite/appwriteCbseResultClassX";
import {
  AcademicCapIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrophyIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const AdminCbseResultsManager = ({ grade = "X" }) => {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggle, setToggle] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const detailBasePath =
    grade === "XII"
      ? "/admin/dashboard/cbseResult-XII/"
      : "/admin/dashboard/cbseResult-X/";

  const fetchResults = useCallback(async () => {
    try {
      const response =
        grade === "XII"
          ? await cbseResultClassXService.getCbseResultClassXII()
          : await cbseResultClassXService.getCbseResultClassX();
      if (response?.documents) {
        setResult(response.documents);
      }
    } catch (error) {
      console.error(`Failed to load Class ${grade} CBSE results:`, error);
      toast.error(`Failed to load Class ${grade} CBSE results`, {
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  }, [grade]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const filteredResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return result;
    return result.filter((item) =>
      `${item.session || ""} ${item.heading || ""} ${item.heading2 || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [result, searchQuery]);

  const handleDeleted = (deletedId) => {
    setResult((prev) => prev.filter((item) => item.$id !== deletedId));
  };

  const handleCreateSuccess = async () => {
    setToggle(false);
    setSearchQuery("");
    await fetchResults();
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              CBSE Results Management
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {toggle
                  ? `Add Class ${grade} CBSE Result`
                  : `Class ${grade} Result Archive`}
              </h2>
              {!loading && !toggle && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <AcademicCapIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {filteredResults.length}
                    {searchQuery ? ` of ${result.length}` : ""}{" "}
                    {filteredResults.length === 1 ? "Session" : "Sessions"}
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
                <span>Add New Result</span>
              </>
            )}
          </button>
        </div>

        {toggle ? (
          <CbseResultForm grade={grade} onSuccess={handleCreateSuccess} />
        ) : (
          <>
            {/* Search Bar */}
            {!loading && result.length > 0 && (
              <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
                  Manage published Class {grade} board result sessions, toppers,
                  and subject-wise highlights.
                </p>

                <div className="relative w-full sm:w-72 shrink-0">
                  <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search session or heading..."
                    aria-label={`Search Class ${grade} CBSE results`}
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
            )}

            {/* Table / Loading / Empty States */}
            {loading ? (
              <div className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden">
                <div className="bg-[#10243A] px-5 py-3.5 flex justify-between">
                  <SkeletonBlock darkSurface className="h-4 w-24" />
                  <SkeletonBlock darkSurface className="h-4 w-40" />
                  <SkeletonBlock darkSurface className="h-4 w-32" />
                </div>
                <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                  {[1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="px-5 py-4 flex items-center justify-between gap-4"
                    >
                      <SkeletonBlock className="h-6 w-20 rounded-full" />
                      <SkeletonBlock className="h-4 w-52" />
                      <SkeletonBlock className="h-6 w-36" />
                      <div className="flex gap-2">
                        <SkeletonBlock className="h-8 w-16 rounded-[8px]" />
                        <SkeletonBlock className="h-8 w-20 rounded-[8px]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : result.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
                  <TrophyIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    No Class {grade} Results Published
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                    Add your first Class {grade} CBSE board result session to
                    showcase toppers, achievers, and subject-wise marks.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setToggle(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Class {grade} Result</span>
                </button>
              </div>
            ) : filteredResults.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No Class {grade} results match &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <ResultTable
                result={filteredResults}
                path={detailBasePath}
                grade={grade}
                onDeleted={handleDeleted}
              />
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default AdminCbseResultsManager;
