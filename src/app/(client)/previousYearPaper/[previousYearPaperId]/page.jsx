"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import previousYearPaperService from "@/appwrite/appwritePreviousYearPaper";
import pdfUploadService from "@/appwrite/pdfUploadService";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import {
  ArrowDownTrayIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const CLASS_OPTIONS = [
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
];

const PreviousYearPaperId = ({ params }) => {
  const id = params.previousYearPaperId.slice(5);
  const [loading, setLoading] = useState(true);
  const [papers, setPapers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);

  useEffect(() => {
    setLoading(true);
    previousYearPaperService
      .getPreviousYearPaper()
      .then((paper) => {
        if (paper?.documents) {
          const selectedClass = paper.documents.filter((p) => p.class === id);
          setPapers(selectedClass);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch previous year papers:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const groupBySession = (data) => {
    const grouped = data.reduce((acc, item) => {
      if (!acc[item.session]) {
        acc[item.session] = [];
      }
      acc[item.session].push(item);
      return acc;
    }, {});

    for (const session in grouped) {
      grouped[session].sort(
        (a, b) => new Date(b.$createdAt) - new Date(a.$createdAt)
      );
    }

    return Object.entries(grouped).sort(([, a], [, b]) => {
      return new Date(b[0]?.$createdAt || 0) - new Date(a[0]?.$createdAt || 0);
    });
  };

  const handlePdf = async (fileId, rowId) => {
    setOpeningId(rowId);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open PDF:", error);
    } finally {
      setOpeningId(null);
    }
  };

  const filteredPapers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return papers;
    return papers.filter((item) =>
      `${item.subject || ""} ${item.examType || ""} ${item.session || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [papers, searchQuery]);

  const groupedData = useMemo(
    () => groupBySession(filteredPapers),
    [filteredPapers]
  );

  return (
    <Container>
      <PageHeader
        eyebrow="Academic Archive"
        title={`Previous Year Papers — Class ${id}`}
        subtitle="Download subject-wise examination question papers organized by academic session."
      />
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Class Switcher Bar */}
        <div className="flex justify-center">
          <nav
            aria-label="Class archive selector"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-1.5 shadow-[0_6px_20px_rgba(16,36,58,0.06)]"
          >
            {CLASS_OPTIONS.map((cls) => {
              const active = cls === id;
              return (
                <Link
                  key={cls}
                  href={`/previousYearPaper/class${cls}`}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                      : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                  }`}
                >
                  Class {cls}
                </Link>
              );
            })}
          </nav>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <SkeletonBlock className="h-9 w-32 rounded-[8px]" />
                <SkeletonBlock className="h-9 w-36 rounded-[8px]" />
              </div>
              <SkeletonBlock className="h-10 w-full sm:w-72 rounded-[8px]" />
            </div>

            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <SkeletonBlock className="h-7 w-44" />
                <SkeletonBlock className="h-6 w-24 rounded-full" />
              </div>
              <div className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden">
                <div className="bg-[#10243A] px-6 py-3.5 flex justify-between">
                  <SkeletonBlock darkSurface className="h-4 w-36" />
                  <SkeletonBlock darkSurface className="h-4 w-28" />
                </div>
                <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                  {[1, 2, 3, 4].map((row) => (
                    <div
                      key={row}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 w-1/2">
                        <SkeletonBlock className="h-9 w-9 rounded-[8px] shrink-0" />
                        <SkeletonBlock className="h-4 w-44" />
                      </div>
                      <SkeletonBlock className="h-9 w-40 rounded-[8px]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : papers.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <FolderOpenIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
              No Papers Uploaded Yet
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1] max-w-md mx-auto">
              Previous year question papers for Class {id} are currently being
              updated. Please check back soon or select another class above.
            </p>
          </div>
        ) : (
          <>
            {/* Summary & Filter Toolbar */}
            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3.5 py-2 rounded-[8px] bg-[#10243A] dark:bg-[#0B1C2B] text-white flex items-center gap-2">
                  <DocumentTextIcon className="w-4 h-4 text-[#C8A96B]" />
                  <span className="font-nav text-xs font-semibold">
                    {papers.length} {papers.length === 1 ? "Paper" : "Papers"}{" "}
                    Available
                  </span>
                </div>
                <div className="px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  {groupedData.length}{" "}
                  {groupedData.length === 1 ? "Session" : "Sessions"}
                </div>
              </div>

              <div className="relative w-full sm:w-72">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject, exam or session..."
                  aria-label="Search question papers"
                  className="w-full pl-9 pr-4 py-2 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
              </div>
            </div>

            {groupedData.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No question papers match &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              groupedData.map(([session, items]) => (
                <section
                  key={session}
                  className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
                    <div>
                      <span className="font-nav text-[11px] uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                        Academic Year · Class {id}
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-0.5">
                        Session {session}
                      </h2>
                    </div>
                    <span className="font-nav text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
                      {items.length}{" "}
                      {items.length === 1 ? "Document" : "Documents"}
                    </span>
                  </div>

                  {session && (
                    <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
                      <table className="min-w-full text-sm border-collapse">
                        <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
                          <tr>
                            <th
                              scope="col"
                              className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
                            >
                              Subject
                            </th>
                            <th
                              scope="col"
                              className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
                            >
                              Examination
                            </th>
                            <th
                              scope="col"
                              className="px-5 py-3.5 text-right font-semibold border-b border-[#C8A96B]/40"
                            >
                              Document
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                          {items.map((item) => {
                            const isOpening = openingId === item.$id;
                            return (
                              <tr
                                key={item.$id}
                                className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                              >
                                <td className="px-5 py-4 text-left">
                                  <div className="flex items-center gap-3">
                                    <span className="w-9 h-9 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#10243A] dark:text-[#C8A96B] shrink-0">
                                      <DocumentTextIcon className="w-4 h-4" />
                                    </span>
                                    <span className="font-semibold text-[#10243A] dark:text-white">
                                      {item.subject}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-5 py-4 text-left">
                                  {item.examType ? (
                                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-nav font-medium bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#CBD5E1] border border-[#E5E0D5] dark:border-[#1E354D]">
                                      {item.examType}
                                    </span>
                                  ) : (
                                    <span className="text-xs text-[#8A96A3]">
                                      Question Paper
                                    </span>
                                  )}
                                </td>
                                <td className="px-5 py-4 text-right">
                                  <button
                                    type="button"
                                    disabled={isOpening}
                                    onClick={() =>
                                      handlePdf(item.fileData, item.$id)
                                    }
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#10243A] hover:text-white dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold transition-all duration-200 disabled:opacity-60 cursor-pointer"
                                  >
                                    <ArrowDownTrayIcon className="w-4 h-4" />
                                    <span>
                                      {isOpening
                                        ? "Opening PDF..."
                                        : "Read & Download"}
                                    </span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))
            )}
          </>
        )}
      </div>
    </Container>
  );
};

export default PreviousYearPaperId;
