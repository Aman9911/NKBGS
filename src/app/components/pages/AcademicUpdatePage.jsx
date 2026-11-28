"use client";
import { useEffect, useMemo, useState } from "react";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import academicUpdateService from "@/appwrite/appwriteAcademicUpdate";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowDownTrayIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const CLASSES = [
  "I",
  "II",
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

const AcademicUpdatePage = () => {
  const [selectedClass, setSelectedClass] = useState("I");
  const [academicUpdate, setAcademicUpdate] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);

  const resolveSubjects = async (subjectIds = []) => {
    try {
      const results = await Promise.all(
        subjectIds.map(async (id) => {
          const sub = await academicUpdateService.getSubject(id);
          return sub || null;
        })
      );
      return results.filter((item) => item !== null);
    } catch (error) {
      console.error("Error resolving academic update subjects:", error);
      return [];
    }
  };

  useEffect(() => {
    let active = true;

    const fetchAcademicUpdate = async () => {
      try {
        const res = await academicUpdateService.getAcademicUpdate();
        if (!active || !res?.documents) {
          if (active) setLoading(false);
          return;
        }

        const updatedDocuments = await Promise.all(
          res.documents.map(async (doc) => {
            const subject = await resolveSubjects(doc.subject);
            return {
              ...doc,
              subject,
            };
          })
        );

        if (!active) return;
        setAcademicUpdate(updatedDocuments);
      } catch (error) {
        console.error("Error fetching academic updates:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchAcademicUpdate();
    return () => {
      active = false;
    };
  }, []);

  const handleClassClick = (className) => {
    setSelectedClass(className);
    setSearchQuery("");
  };

  const handlePdf = async (fileId, rowKey) => {
    setOpeningId(rowKey);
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

  const classSections = useMemo(
    () =>
      academicUpdate.filter(
        (item) => item.class === selectedClass && Boolean(item.title)
      ),
    [academicUpdate, selectedClass]
  );

  const totalDocuments = useMemo(
    () =>
      classSections.reduce((sum, sec) => sum + (sec.subject?.length || 0), 0),
    [classSections]
  );

  const filteredSections = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return classSections;
    return classSections
      .map((sec) => {
        const titleMatches = sec.title?.toLowerCase().includes(query);
        const matchedSubjects = titleMatches
          ? sec.subject || []
          : (sec.subject || []).filter((s) =>
              s.subject?.toLowerCase().includes(query)
            );
        return { ...sec, subject: matchedSubjects };
      })
      .filter((sec) => (sec.subject?.length || 0) > 0);
  }, [classSections, searchQuery]);

  return (
    <Container>
      <PageHeader
        eyebrow="Academics"
        title="Academic Updates &amp; Syllabus"
        subtitle="Select a grade to access term syllabi, circulars, and study resources."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Grade Selector Strip */}
        <div className="flex justify-center">
          <nav
            aria-label="Grade selector"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-1.5 shadow-[0_6px_20px_rgba(16,36,58,0.06)]"
          >
            {CLASSES.map((classItem) => {
              const active = selectedClass === classItem;
              return (
                <button
                  key={classItem}
                  type="button"
                  onClick={() => handleClassClick(classItem)}
                  aria-current={active ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-[8px] font-nav text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                      : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                  }`}
                >
                  Class {classItem}
                </button>
              );
            })}
          </nav>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SkeletonBlock className="h-9 w-28 rounded-[8px]" />
                <SkeletonBlock className="h-9 w-32 rounded-[8px]" />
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
        ) : classSections.length === 0 ? (
          <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-12 text-center space-y-3">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <FolderOpenIcon className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
              No Updates Available for Class {selectedClass}
            </h2>
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1] max-w-md mx-auto">
              Syllabi and academic circulars for Class {selectedClass} have not
              been published yet. Please check back later or select another
              grade above.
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
                    Class {selectedClass} · {totalDocuments}{" "}
                    {totalDocuments === 1 ? "Document" : "Documents"}
                  </span>
                </div>
                <div className="px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  {classSections.length}{" "}
                  {classSections.length === 1 ? "Category" : "Categories"}
                </div>
              </div>

              <div className="relative w-full sm:w-72">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search subject or section..."
                  aria-label="Search academic updates"
                  className="w-full pl-9 pr-4 py-2 rounded-[8px] text-sm bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
                />
              </div>
            </div>

            {filteredSections.length === 0 ? (
              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm sm:text-base text-[#687887] dark:text-[#CBD5E1]">
                  No academic resources match &ldquo;{searchQuery}&rdquo; in
                  Class {selectedClass}.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              filteredSections.map((section) => (
                <section
                  key={section.$id}
                  className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D5] dark:border-[#1E354D] pb-4">
                    <div>
                      <span className="font-nav text-[11px] uppercase tracking-[0.18em] text-[#C8A96B] font-semibold">
                        Class {selectedClass} · Study Resources
                      </span>
                      <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#10243A] dark:text-white mt-0.5">
                        {section.title}
                      </h2>
                    </div>
                    <span className="font-nav text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] border border-[#E5E0D5] dark:border-[#1E354D]">
                      {section.subject?.length || 0}{" "}
                      {(section.subject?.length || 0) === 1
                        ? "Subject"
                        : "Subjects"}
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D]">
                    <table className="min-w-full text-sm border-collapse">
                      <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
                        <tr>
                          <th
                            scope="col"
                            className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
                          >
                            Subject Name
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
                        {section.subject?.map((sub, index) => {
                          const rowKey = sub.$id || `${section.$id}-${index}`;
                          const isOpening = openingId === rowKey;
                          return (
                            <tr
                              key={rowKey}
                              className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/70 dark:hover:bg-[#0B1C2B]/70 transition-colors"
                            >
                              <td className="px-5 py-4 text-left">
                                <div className="flex items-center gap-3">
                                  <span className="w-9 h-9 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#10243A] dark:text-[#C8A96B] shrink-0">
                                    <DocumentTextIcon className="w-4 h-4" />
                                  </span>
                                  <span className="font-semibold text-[#10243A] dark:text-white">
                                    {sub.subject}
                                  </span>
                                </div>
                              </td>
                              <td className="px-5 py-4 text-right">
                                <button
                                  type="button"
                                  disabled={isOpening}
                                  onClick={() => handlePdf(sub.link, rowKey)}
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
                </section>
              ))
            )}
          </>
        )}
      </div>
    </Container>
  );
};

export default AcademicUpdatePage;
