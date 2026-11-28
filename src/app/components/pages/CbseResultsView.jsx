"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import StudentCard from "@/app/components/client/StudentCard";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import cbseResultClassXService from "@/appwrite/appwriteCbseResultClassX";
import { MagnifyingGlassIcon, TrophyIcon } from "@heroicons/react/24/outline";

function addPositions(data) {
  if (!Array.isArray(data)) {
    throw new TypeError("Input data must be an array");
  }

  const sortedData = data
    .map((item) => ({
      ...item,
      percentage: parseFloat(item.percentage),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  let currentPosition = 0;
  let lastPercentage = null;

  sortedData.forEach((item, index) => {
    if (item.percentage !== lastPercentage) {
      currentPosition = index + 1;
      lastPercentage = item.percentage;
    }
    item.position = currentPosition;
  });

  return sortedData;
}

async function resolveLinkedRecords(ids = [], fetcher) {
  try {
    const results = await Promise.all(
      ids.map(async (id) => {
        const record = await fetcher(id);
        return record || null;
      })
    );
    return results.filter((item) => item !== null);
  } catch (error) {
    console.error("Error resolving CBSE result records:", error);
    return [];
  }
}

function groupSubjectWise(raw = []) {
  return raw.reduce((acc, current) => {
    const existingSubject = acc.find(
      (item) => item.subject === current.subject
    );

    if (!existingSubject) {
      acc.push({
        subject: current.subject,
        percentage: Number(current.percentage),
        data: [
          {
            rollNo: current.rollNo,
            name: current.studentName,
          },
        ],
      });
    } else {
      existingSubject.data.push({
        rollNo: current.rollNo,
        name: current.studentName,
      });
    }

    return acc;
  }, []);
}

const CbseResultsView = ({ classVariant, title, subtitle }) => {
  const [result, setResult] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState(null);
  const [scholarQuery, setScholarQuery] = useState("");

  useEffect(() => {
    let active = true;
    const listMethod =
      classVariant === "XII"
        ? cbseResultClassXService.getCbseResultClassXII()
        : cbseResultClassXService.getCbseResultClassX();

    listMethod
      .then(async (data) => {
        if (!active || !data?.documents?.length) {
          if (active) setLoading(false);
          return;
        }

        const updatedDocuments = await Promise.all(
          data.documents.map(async (doc) => {
            const [ninety, top, achiever, subjectWiseRaw] = await Promise.all([
              resolveLinkedRecords(
                doc.ninety,
                cbseResultClassXService.getNinetyById.bind(
                  cbseResultClassXService
                )
              ),
              resolveLinkedRecords(
                doc.topper,
                cbseResultClassXService.getTopperById.bind(
                  cbseResultClassXService
                )
              ),
              resolveLinkedRecords(
                doc.achiever,
                cbseResultClassXService.getAchieverById.bind(
                  cbseResultClassXService
                )
              ),
              resolveLinkedRecords(
                doc.subjectWise,
                cbseResultClassXService.getSubjectWiseById.bind(
                  cbseResultClassXService
                )
              ),
            ]);

            return {
              ...doc,
              ninety,
              topper: addPositions(top),
              achiever,
              subjectWise: groupSubjectWise(subjectWiseRaw),
            };
          })
        );

        if (!active) return;
        const firstSession = updatedDocuments[0]?.session ?? null;
        setSelectedSession(firstSession);
        setResult([...updatedDocuments].reverse());
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch CBSE board results:", error);
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [classVariant]);

  const activeItem = result.find((item) => item.session === selectedSession);

  return (
    <Container>
      <PageHeader
        eyebrow="Academic Distinction"
        title={title}
        subtitle={subtitle}
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* Top Controls: Class Switcher + Academic Session Selector */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-5">
          <nav
            aria-label="Board class switcher"
            className="inline-flex items-center rounded-[10px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-1 shadow-[0_4px_14px_rgba(16,36,58,0.05)]"
          >
            <Link
              href="/cbseResult-X"
              aria-current={classVariant === "X" ? "page" : undefined}
              className={`px-4 py-2 rounded-[7px] font-nav text-xs sm:text-sm font-semibold transition-all duration-200 ${
                classVariant === "X"
                  ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A]"
                  : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white"
              }`}
            >
              Class X Results
            </Link>
            <Link
              href="/cbseResult-XII"
              aria-current={classVariant === "XII" ? "page" : undefined}
              className={`px-4 py-2 rounded-[7px] font-nav text-xs sm:text-sm font-semibold transition-all duration-200 ${
                classVariant === "XII"
                  ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A]"
                  : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white"
              }`}
            >
              Class XII Results
            </Link>
          </nav>

          {loading ? (
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-10 w-24 rounded-[8px]" />
              <SkeletonBlock className="h-10 w-24 rounded-[8px]" />
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="font-nav text-[11px] uppercase tracking-[0.16em] text-[#687887] dark:text-[#94A3B8] mr-1">
                Session:
              </span>
              {result.map((data) => {
                const active = data.session === selectedSession;
                return (
                  <button
                    key={data.$id}
                    type="button"
                    onClick={() => {
                      setSelectedSession(data.session);
                      setScholarQuery("");
                    }}
                    className={`py-2 px-4 rounded-[8px] font-nav text-xs sm:text-sm transition-all duration-[250ms] cursor-pointer ${
                      active
                        ? "font-semibold bg-[#10243A] text-[#C8A96B] border border-[#C8A96B] shadow-sm"
                        : "font-medium bg-white dark:bg-[#10243A] text-[#687887] dark:text-[#CBD5E1] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                    }`}
                  >
                    {data.session}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading ? (
          <div className="space-y-10">
            <div className="rounded-[14px] bg-[#10243A] border border-[#C8A96B]/30 p-8 sm:p-10 text-center space-y-4">
              <SkeletonBlock darkSurface className="h-4 w-48 mx-auto" />
              <SkeletonBlock darkSurface className="h-9 w-80 max-w-full mx-auto" />
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <SkeletonBlock darkSurface className="h-8 w-64 rounded-full" />
                <SkeletonBlock darkSurface className="h-8 w-48 rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((card) => (
                <div
                  key={card}
                  className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-2"
                >
                  <SkeletonBlock className="h-3 w-24" />
                  <SkeletonBlock className="h-8 w-16" />
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {[1, 2, 3].map((card) => (
                <StudentCard key={card} tag="loading" />
              ))}
            </div>
          </div>
        ) : !activeItem ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-12 text-center text-[#687887] dark:text-[#CBD5E1]">
            No board results uploaded for Class {classVariant} yet.
          </div>
        ) : (
          <div key={activeItem.$id} className="space-y-10">
            {/* Ceremonial Royal Navy Result Banner */}
            {(() => {
              const headings = [
                activeItem.heading,
                activeItem.heading2,
                activeItem.heading3,
                activeItem.heading4,
              ].filter(Boolean);

              const mainHeadline =
                headings[0] ||
                `CLASS ${classVariant} CBSE RESULT ${activeItem.session}`;
              const lastLine =
                headings.length > 2 ? headings[headings.length - 1] : null;
              const middleLines =
                headings.length > 2
                  ? headings.slice(1, headings.length - 1)
                  : headings.slice(1);

              return (
                <section className="relative overflow-hidden rounded-[14px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#C8A96B]/45 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_12px_32px_rgba(16,36,58,0.14)]">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent" />
                  <div className="max-w-3xl mx-auto space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C8A96B]/40 text-[#C8A96B] font-nav text-[11px] font-semibold uppercase tracking-[0.18em]">
                      <TrophyIcon className="w-3.5 h-3.5" />
                      <span>Board Excellence · Session {activeItem.session}</span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white uppercase tracking-tight leading-tight">
                      {mainHeadline}
                    </h2>

                    {middleLines.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        {middleLines.map((line, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 rounded-[10px] bg-white/10 border border-white/15 font-nav text-xs sm:text-sm font-semibold text-[#F7F4EC] uppercase tracking-wide"
                          >
                            {line}
                          </span>
                        ))}
                      </div>
                    )}

                    {lastLine && (
                      <div className="pt-1">
                        <span className="inline-block px-5 py-1.5 rounded-full bg-[#C8A96B] text-[#10243A] font-nav text-xs sm:text-sm font-bold uppercase tracking-[0.14em]">
                          {lastLine}
                        </span>
                      </div>
                    )}
                  </div>
                </section>
              );
            })()}

            {/* Merit Overview Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 shadow-[0_6px_20px_rgba(16,36,58,0.05)]">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B59454]">
                  School Toppers
                </span>
                <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                  {activeItem.topper.length}
                </div>
              </div>
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 shadow-[0_6px_20px_rgba(16,36,58,0.05)]">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B59454]">
                  Perfect 100 Achievers
                </span>
                <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                  {activeItem.achiever.length}
                </div>
              </div>
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 shadow-[0_6px_20px_rgba(16,36,58,0.05)]">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B59454]">
                  90% &amp; Above Scholars
                </span>
                <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-white mt-1">
                  {activeItem.ninety.length}
                </div>
              </div>
              <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 shadow-[0_6px_20px_rgba(16,36,58,0.05)]">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B59454]">
                  Subjects Analyzed
                </span>
                <div className="font-serif text-3xl font-bold text-[#10243A] dark:text-[#C8A96B] mt-1">
                  {activeItem.subjectWise.length}
                </div>
              </div>
            </div>

            {/* School Toppers */}
            {activeItem.topper.length > 0 && (
              <section className="space-y-6">
                <div className="text-center">
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Merit List
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white uppercase mt-1">
                    School Toppers
                  </h2>
                  <div className="w-12 h-[2px] bg-[#C8A96B] mx-auto mt-3" />
                </div>
                <div className="flex flex-row flex-wrap justify-center gap-6">
                  {activeItem.topper.map((top) => (
                    <StudentCard key={top.$id} data={top} tag="toper" />
                  ))}
                </div>
              </section>
            )}

            {/* Perfect 100 Achievers */}
            {activeItem.achiever.length > 0 && (
              <section className="space-y-6">
                <div className="text-center">
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Centum Excellence
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white uppercase mt-1">
                    Perfect 100 Achievers
                  </h2>
                  <div className="w-12 h-[2px] bg-[#C8A96B] mx-auto mt-3" />
                </div>
                <div className="flex flex-row flex-wrap justify-center gap-6">
                  {activeItem.achiever.map((achiev) => (
                    <StudentCard key={achiev.$id} data={achiev} />
                  ))}
                </div>
              </section>
            )}

            {/* Students Securing 90% and Above */}
            {activeItem.ninety.length > 0 && (() => {
              const q = scholarQuery.trim().toLowerCase();
              const filteredNinety = q
                ? activeItem.ninety.filter((r) =>
                    `${r.studentName || ""} ${r.rollNo || ""}`
                      .toLowerCase()
                      .includes(q)
                  )
                : activeItem.ninety;

              return (
                <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-8 shadow-[0_6px_24px_rgba(16,36,58,0.06)] space-y-5">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
                    <div>
                      <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                        Honour Roll · {activeItem.ninety.length} Scholars
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white uppercase mt-1">
                        Students Securing 90% and Above
                      </h2>
                    </div>

                    <div className="relative w-full md:w-72">
                      <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={scholarQuery}
                        onChange={(e) => setScholarQuery(e.target.value)}
                        placeholder="Search by student or roll no..."
                        aria-label="Filter 90 percent and above students"
                        className="w-full pl-9 pr-4 py-2 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
                    <table className="min-w-full text-xs md:text-sm border-collapse">
                      <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav uppercase tracking-wider">
                        <tr>
                          <th className="px-4 py-3.5 text-center font-semibold">
                            S. No.
                          </th>
                          <th className="px-4 py-3.5 text-center font-semibold">
                            Roll No
                          </th>
                          <th className="px-4 py-3.5 text-left font-semibold">
                            Student Name
                          </th>
                          <th className="px-4 py-3.5 text-center font-semibold">
                            %
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                        {filteredNinety.length === 0 ? (
                          <tr>
                            <td
                              colSpan={4}
                              className="px-4 py-6 text-center text-[#687887] dark:text-[#94A3B8]"
                            >
                              No students match &ldquo;{scholarQuery}&rdquo;.
                            </td>
                          </tr>
                        ) : (
                          filteredNinety.map((row, index) => (
                            <tr
                              key={row.$id}
                              className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                            >
                              <td className="px-4 py-3 text-center">
                                {index + 1}
                              </td>
                              <td className="px-4 py-3 text-center font-mono text-xs">
                                {row.rollNo}
                              </td>
                              <td className="px-4 py-3 text-left font-semibold text-[#10243A] dark:text-white">
                                {row.studentName}
                              </td>
                              <td className="px-4 py-3 text-center">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 font-nav font-bold text-[#10243A] dark:text-[#C8A96B]">
                                  {row.percentage}%
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </section>
              );
            })()}

            {/* Highest Marks Subject Wise Analysis */}
            {activeItem.subjectWise.length > 0 && (
              <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-8 shadow-[0_6px_24px_rgba(16,36,58,0.06)] space-y-5">
                <div className="border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                      Subject Distinction
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white uppercase mt-1">
                      Highest Marks Subject Wise Analysis
                    </h2>
                  </div>
                  <span className="font-nav text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
                    {activeItem.subjectWise.length} Subjects
                  </span>
                </div>

                <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
                  <table className="min-w-full text-xs md:text-sm border-collapse">
                    <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3.5 text-center border-r border-[#C8A96B]/30 font-semibold">
                          Subjects
                        </th>
                        <th className="px-4 py-3.5 text-center border-r border-[#C8A96B]/30 font-semibold">
                          %
                        </th>
                        <th className="px-4 py-3.5 text-center border-r border-[#C8A96B]/30 font-semibold">
                          S. No.
                        </th>
                        <th className="px-4 py-3.5 text-center border-r border-[#C8A96B]/30 font-semibold">
                          Roll No
                        </th>
                        <th className="px-4 py-3.5 text-left font-semibold">
                          Student Name
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeItem.subjectWise.map((subItem, index) => (
                        <React.Fragment key={subItem.subject || index}>
                          <tr className="text-center border-t border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-[#E5E0D5] bg-[#F7F4EC]/40 dark:bg-[#0B1C2B]/40">
                            <td
                              className="px-4 py-3 font-semibold text-[#10243A] dark:text-white border-r border-[#E5E0D5] dark:border-[#1E354D]"
                              rowSpan={subItem?.data?.length + 1}
                            >
                              {subItem.subject}
                            </td>
                            <td
                              className="px-3 py-3 border-r border-[#E5E0D5] dark:border-[#1E354D]"
                              rowSpan={subItem?.data?.length + 1}
                            >
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav font-bold">
                                {subItem.percentage}
                              </span>
                            </td>
                          </tr>
                          {subItem?.data?.map((data, idx) => (
                            <tr
                              className="border-t border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/60 dark:hover:bg-[#0B1C2B]/60 transition-colors"
                              key={data.rollNo || idx}
                            >
                              <td className="px-3 py-2.5 text-center border-r border-[#E5E0D5] dark:border-[#1E354D]">
                                {idx + 1}
                              </td>
                              <td className="px-3 py-2.5 text-center font-mono text-xs border-r border-[#E5E0D5] dark:border-[#1E354D]">
                                {data.rollNo}
                              </td>
                              <td className="px-4 py-2.5 text-left font-medium text-[#10243A] dark:text-white">
                                {data.name}
                              </td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </Container>
  );
};

export default CbseResultsView;
