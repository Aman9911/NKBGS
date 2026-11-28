"use client";
import AcademicUpdateForm from "@/app/components/AcademicUpdateForm";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import academicUpdateService from "@/appwrite/appwriteAcademicUpdate";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowDownTrayIcon,
  DocumentTextIcon,
  FolderOpenIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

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
  const [academicUpdate, setAcademicUpdate] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggle, setToggle] = useState(false);
  const [selectedClass, setSelectedClass] = useState("I");
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const resolveSubjects = async (subjectIds = []) => {
    try {
      const results = await Promise.all(
        subjectIds.map(async (id) => {
          try {
            const sub = await academicUpdateService.getSubject(id);
            return sub || null;
          } catch {
            return null;
          }
        })
      );
      return results.filter((item) => item !== null);
    } catch (error) {
      console.error("Error resolving academic update subjects:", error);
      return [];
    }
  };

  const fetchAcademicUpdate = useCallback(async () => {
    try {
      const res = await academicUpdateService.getAcademicUpdate();
      if (!res?.documents) {
        setAcademicUpdate([]);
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
      setAcademicUpdate(updatedDocuments);
    } catch (error) {
      console.error("Error fetching academic updates:", error);
      toast.error("Failed to load academic updates", {
        position: "top-right",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAcademicUpdate();
  }, [fetchAcademicUpdate]);

  const classCounts = useMemo(() => {
    const counts = {};
    for (const cls of CLASSES) counts[cls] = 0;
    for (const item of academicUpdate) {
      if (item.class && item.title) {
        counts[item.class] =
          (counts[item.class] || 0) + (item.subject?.length || 0);
      }
    }
    return counts;
  }, [academicUpdate]);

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

  const handleClassClick = (className) => {
    setSelectedClass(className);
    setSearchQuery("");
    setConfirmDeleteId(null);
  };

  const handlePdf = async (fileId, rowKey) => {
    setOpeningId(rowKey);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } catch (error) {
      console.error("Failed to open PDF:", error);
      toast.error("Unable to open PDF", { position: "top-right" });
    } finally {
      setOpeningId(null);
    }
  };

  const handleDelete = async (sectionDoc, subjectItem) => {
    if (!subjectItem?.$id) {
      toast.error("Unable to delete item", { position: "top-right" });
      return;
    }

    setDeletingId(subjectItem.$id);
    try {
      const remainingSubjectIds = (sectionDoc.subject || [])
        .filter((s) => s.$id !== subjectItem.$id)
        .map((s) => s.$id);

      if (remainingSubjectIds.length > 0) {
        await academicUpdateService.updateAcademicUpdate(sectionDoc.$id, {
          classes: sectionDoc.class,
          title: sectionDoc.title,
          subject: remainingSubjectIds,
        });
      } else {
        await academicUpdateService.deleteAcademicUpdate(sectionDoc.$id);
      }

      await academicUpdateService.deleteSubject(subjectItem.$id);
      if (subjectItem.link) {
        await pdfUploadService.deleteFile(subjectItem.link);
      }

      setAcademicUpdate((prev) =>
        prev
          .map((doc) => {
            if (doc.$id !== sectionDoc.$id) return doc;
            const nextSubjects = (doc.subject || []).filter(
              (s) => s.$id !== subjectItem.$id
            );
            return nextSubjects.length > 0
              ? { ...doc, subject: nextSubjects }
              : null;
          })
          .filter(Boolean)
      );

      setConfirmDeleteId(null);
      toast.success("Document deleted successfully", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Failed to delete academic update item:", error);
      toast.error("Failed to delete document", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateSuccess = async (createdClass) => {
    setToggle(false);
    if (createdClass) {
      setSelectedClass(createdClass);
    }
    setSearchQuery("");
    await fetchAcademicUpdate();
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Academics Management
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {toggle
                  ? "Add Academic Update"
                  : `Class ${selectedClass} Updates & Syllabi`}
              </h2>
              {!loading && !toggle && (
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <DocumentTextIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {totalDocuments}{" "}
                    {totalDocuments === 1 ? "Document" : "Documents"} ·{" "}
                    {classSections.length}{" "}
                    {classSections.length === 1 ? "Category" : "Categories"}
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
                <span>Add New Update</span>
              </>
            )}
          </button>
        </div>

        {toggle ? (
          <AcademicUpdateForm
            defaultClass={selectedClass}
            onSuccess={handleCreateSuccess}
          />
        ) : (
          <>
            {/* Grade Tabs & Search Bar */}
            <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10243A] dark:text-[#C8A96B]">
                  Select Grade
                </span>

                <div className="relative w-full lg:w-72">
                  <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter Class ${selectedClass} subjects...`}
                    aria-label="Search academic updates"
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

              <nav
                aria-label="Grade selector"
                className="flex flex-wrap items-center gap-1.5"
              >
                {CLASSES.map((classItem) => {
                  const active = selectedClass === classItem;
                  const count = classCounts[classItem] || 0;
                  return (
                    <button
                      key={classItem}
                      type="button"
                      onClick={() => handleClassClick(classItem)}
                      aria-current={active ? "page" : undefined}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer ${
                        active
                          ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                          : "bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-[#CBD5E1] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                      }`}
                    >
                      <span>Class {classItem}</span>
                      {!loading && count > 0 && (
                        <span
                          className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                            active
                              ? "bg-[#C8A96B]/20 text-[#C8A96B] dark:bg-[#10243A]/15 dark:text-[#10243A]"
                              : "bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#687887] dark:text-[#94A3B8]"
                          }`}
                        >
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Content Area */}
            {loading ? (
              <div className="space-y-5">
                {[1, 2].map((card) => (
                  <div
                    key={card}
                    className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden"
                  >
                    <div className="p-4 bg-[#F7F4EC]/50 dark:bg-[#0B1C2B]/60 flex items-center justify-between border-b border-[#E5E0D5] dark:border-[#1E354D]">
                      <SkeletonBlock className="h-5 w-44" />
                      <SkeletonBlock className="h-6 w-20 rounded-full" />
                    </div>
                    <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                      {[1, 2].map((row) => (
                        <div
                          key={row}
                          className="px-5 py-4 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <SkeletonBlock className="w-9 h-9 rounded-[8px]" />
                            <SkeletonBlock className="h-4 w-36" />
                          </div>
                          <div className="flex items-center gap-2">
                            <SkeletonBlock className="h-8 w-32 rounded-[8px]" />
                            <SkeletonBlock className="h-8 w-20 rounded-[8px]" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : classSections.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
                  <FolderOpenIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    No Updates for Class {selectedClass}
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                    No holiday homework, syllabi, or study circulars have been
                    uploaded for Class {selectedClass} yet.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setToggle(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add Update for Class {selectedClass}</span>
                </button>
              </div>
            ) : filteredSections.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No resources match &ldquo;{searchQuery}&rdquo; in Class{" "}
                  {selectedClass}.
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
              <div className="space-y-5">
                {filteredSections.map((section) => (
                  <div
                    key={section.$id}
                    className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] overflow-hidden shadow-[0_4px_16px_rgba(16,36,58,0.04)]"
                  >
                    <div className="px-5 py-4 bg-[#F7F4EC]/70 dark:bg-[#0B1C2B]/70 border-b border-[#E5E0D5] dark:border-[#1E354D] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                          Class {selectedClass} · Category
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                          {section.title}
                        </h3>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                        {section.subject?.length || 0}{" "}
                        {(section.subject?.length || 0) === 1
                          ? "Subject"
                          : "Subjects"}
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border-collapse">
                        <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
                          <tr>
                            <th
                              scope="col"
                              className="px-5 py-3 text-left font-semibold border-b border-[#C8A96B]/40"
                            >
                              Subject Name
                            </th>
                            <th
                              scope="col"
                              className="px-5 py-3 text-right font-semibold border-b border-[#C8A96B]/40"
                            >
                              Document &amp; Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
                          {section.subject?.map((sub, index) => {
                            const rowKey = sub.$id || `${section.$id}-${index}`;
                            const isOpening = openingId === rowKey;
                            const isConfirming = confirmDeleteId === sub.$id;
                            const isDeleting = deletingId === sub.$id;

                            return (
                              <tr
                                key={rowKey}
                                className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/50 dark:hover:bg-[#0B1C2B]/50 transition-colors"
                              >
                                <td className="px-5 py-3.5 text-left">
                                  <div className="flex items-center gap-3">
                                    <span className="w-9 h-9 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#10243A] dark:text-[#C8A96B] shrink-0">
                                      <DocumentTextIcon className="w-4 h-4" />
                                    </span>
                                    <span className="font-semibold text-[#10243A] dark:text-white">
                                      {sub.subject}
                                    </span>
                                  </div>
                                </td>

                                <td className="px-5 py-3.5 text-right">
                                  <div className="inline-flex flex-wrap items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      disabled={isOpening || isDeleting}
                                      onClick={() => handlePdf(sub.link, rowKey)}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#10243A] hover:text-white dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                                    >
                                      <ArrowDownTrayIcon className="w-3.5 h-3.5" />
                                      <span>
                                        {isOpening
                                          ? "Opening..."
                                          : "Read & Download"}
                                      </span>
                                    </button>

                                    {isConfirming ? (
                                      <div className="inline-flex items-center gap-1.5">
                                        <button
                                          type="button"
                                          disabled={isDeleting}
                                          onClick={() =>
                                            handleDelete(section, sub)
                                          }
                                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                                        >
                                          {isDeleting
                                            ? "Deleting..."
                                            : "Confirm"}
                                        </button>
                                        <button
                                          type="button"
                                          disabled={isDeleting}
                                          onClick={() =>
                                            setConfirmDeleteId(null)
                                          }
                                          className="px-2.5 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                                        >
                                          Cancel
                                        </button>
                                      </div>
                                    ) : (
                                      <button
                                        type="button"
                                        disabled={isDeleting}
                                        onClick={() =>
                                          setConfirmDeleteId(sub.$id)
                                        }
                                        aria-label={`Delete ${sub.subject}`}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                                      >
                                        <TrashIcon className="w-3.5 h-3.5" />
                                        <span>Delete</span>
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default AcademicUpdatePage;
