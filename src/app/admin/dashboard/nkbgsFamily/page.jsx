"use client";
import AdminNkbgsFamilyForm, {
  DEPARTMENT_OPTIONS,
} from "@/app/components/AdminNkbgsFamilyForm";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import nkbgsFamilyService from "@/appwrite/appwriteNkbgsFamily";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  AcademicCapIcon,
  ArrowTopRightOnSquareIcon,
  BuildingLibraryIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
  UserGroupIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const getDepartmentRank = (dept) => {
  const index = DEPARTMENT_OPTIONS.indexOf(dept);
  return index === -1 ? Infinity : index;
};

const NkbgsFamilyPage = () => {
  const [family, setFamily] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const loadFamily = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await nkbgsFamilyService.getNkbgsFamily();
      setFamily(data?.documents || []);
    } catch (error) {
      console.error("Failed to fetch NKBGS Family:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFamily();
  }, [loadFamily]);

  const departmentCounts = useMemo(() => {
    const counts = {};
    for (const item of family) {
      const dept = item.department || "Other";
      counts[dept] = (counts[dept] || 0) + 1;
    }
    return counts;
  }, [family]);

  const activeDepartments = useMemo(
    () =>
      Object.keys(departmentCounts).sort(
        (a, b) => getDepartmentRank(a) - getDepartmentRank(b)
      ),
    [departmentCounts]
  );

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return family
      .filter((item) => {
        const dept = item.department || "Other";
        if (selectedDepartment !== "All" && dept !== selectedDepartment) {
          return false;
        }
        if (!q) return true;
        return `${item.name || ""} ${item.designation || ""} ${
          item.qualification || ""
        } ${dept}`
          .toLowerCase()
          .includes(q);
      })
      .sort(
        (a, b) =>
          getDepartmentRank(a.department) - getDepartmentRank(b.department)
      );
  }, [family, selectedDepartment, searchQuery]);

  const openCreateForm = () => {
    setEditingMember(null);
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const openEditForm = (member) => {
    setEditingMember(member);
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingMember(null);
  };

  const handleFormSuccess = (savedDoc, mode) => {
    if (savedDoc) {
      if (mode === "update") {
        setFamily((prev) =>
          prev.map((item) => (item.$id === savedDoc.$id ? savedDoc : item))
        );
      } else {
        setFamily((prev) => [savedDoc, ...prev]);
      }
    }
    closeForm();
  };

  const handleOnDelete = async (member) => {
    if (!member?.$id) return;
    setDeletingId(member.$id);
    try {
      const deleted = await nkbgsFamilyService.deleteNkbgsFamily(member.$id);
      if (!deleted) {
        toast.error("Failed to delete member", { position: "top-right" });
        return;
      }
      if (member.file) {
        imageUploadService.deleteFile(member.file).catch(() => {});
      }
      setFamily((prev) => prev.filter((item) => item.$id !== member.$id));
      setConfirmDeleteId(null);
      toast.success("Member deleted successfully", { position: "top-right" });
    } catch (error) {
      console.error("Failed to delete NKBGS Family member:", error);
      toast.error("Failed to delete member", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  const resetFilters = () => {
    setSelectedDepartment("All");
    setSearchQuery("");
  };

  const headingTitle = editingMember
    ? `Edit Profile · ${editingMember.name}`
    : showForm
      ? "Add Faculty Member"
      : "Leadership & Faculty Directory";

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Primary Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Faculty Directory
            </span>
            <div className="flex flex-wrap items-center gap-2.5 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {headingTitle}
              </h2>
              {!loading && !showForm && (
                <>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    <UserGroupIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>
                      {family.length}{" "}
                      {family.length === 1 ? "Member" : "Members"}
                    </span>
                  </span>
                  {activeDepartments.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-medium text-[#687887] dark:text-[#CBD5E1]">
                      <BuildingLibraryIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                      <span>
                        {activeDepartments.length}{" "}
                        {activeDepartments.length === 1
                          ? "Department"
                          : "Departments"}
                      </span>
                    </span>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!showForm && (
              <Link
                href="/nkbgsFamily"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors"
              >
                <span>Public Directory</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}

            <button
              type="button"
              onClick={showForm ? closeForm : openCreateForm}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer ${
                showForm
                  ? "bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B]"
                  : "bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] shadow-sm"
              }`}
            >
              {showForm ? (
                <>
                  <XMarkIcon className="w-4 h-4" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <PlusIcon className="w-4 h-4" />
                  <span>Add New Member</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or Directory */}
        {showForm ? (
          <AdminNkbgsFamilyForm
            initialMember={editingMember}
            onSuccess={handleFormSuccess}
            onCancel={closeForm}
          />
        ) : (
          <>
            {/* Search & Department Filter Bar */}
            {!loading && !fetchError && family.length > 0 && (
              <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-3.5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10243A] dark:text-[#C8A96B]">
                    Filter by Department
                  </span>

                  <div className="relative w-full lg:w-72">
                    <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search name, role, or qualification..."
                      aria-label="Search faculty members"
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

                {activeDepartments.length > 1 && (
                  <div
                    role="group"
                    aria-label="Filter by department"
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {["All", ...activeDepartments].map((dept) => {
                      const active = selectedDepartment === dept;
                      const count =
                        dept === "All"
                          ? family.length
                          : departmentCounts[dept] || 0;
                      const label =
                        dept === "All"
                          ? "All Departments"
                          : dept === "Management"
                            ? "Leadership"
                            : dept;

                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => setSelectedDepartment(dept)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer ${
                            active
                              ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                              : "bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-[#CBD5E1] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                          }`}
                        >
                          <span>{label}</span>
                          <span
                            className={`px-1.5 rounded-full text-[10px] font-bold ${
                              active
                                ? "bg-[#C8A96B]/20 text-[#C8A96B] dark:bg-[#10243A]/15 dark:text-[#10243A]"
                                : "bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#687887] dark:text-[#94A3B8]"
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Content Area */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden"
                  >
                    <div className="p-2.5 bg-white dark:bg-[#10243A]">
                      <SkeletonBlock className="aspect-square w-full rounded-[8px]" />
                    </div>
                    <div className="p-4 space-y-2.5 flex flex-col items-center">
                      <SkeletonBlock className="h-5 w-3/4" />
                      <SkeletonBlock className="h-3.5 w-1/2" />
                      <SkeletonBlock className="h-5 w-24 rounded-full" />
                    </div>
                    <div className="px-4 py-3 border-t border-[#E5E0D5] dark:border-[#1E354D] flex justify-between">
                      <SkeletonBlock className="h-7 w-16 rounded-[7px]" />
                      <SkeletonBlock className="h-7 w-20 rounded-[7px]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : fetchError ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <UserGroupIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    Unable to Load Faculty Directory
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                    There was a network issue loading NKBGS Family profiles.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadFamily}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            ) : family.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
                  <UserGroupIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    No Faculty Members Added Yet
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                    Add leadership and faculty profiles to showcase them on the
                    NKBGS Family directory.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openCreateForm}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add First Member</span>
                </button>
              </div>
            ) : filteredMembers.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No faculty members match your current search or department
                  filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredMembers.map((member) => {
                  const isConfirming = confirmDeleteId === member.$id;
                  const isDeleting = deletingId === member.$id;
                  const deptLabel =
                    member.department === "Management"
                      ? "Leadership"
                      : member.department || "Faculty";
                  const imageUrl = member.file
                    ? imageUploadService.getPreview(member.file).href
                    : null;

                  return (
                    <article
                      key={member.$id}
                      className="group rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_26px_rgba(16,36,58,0.09)] transition-all duration-200 overflow-hidden flex flex-col"
                    >
                      <div className="p-2.5 bg-white dark:bg-[#10243A] border-b border-[#E5E0D5] dark:border-[#1E354D]">
                        <div className="aspect-square w-full relative overflow-hidden rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B]">
                          {imageUrl && (
                            <Image
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                              src={imageUrl}
                              alt={member.name || "Faculty member"}
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          )}
                          <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 backdrop-blur-sm font-nav text-[10px] font-semibold uppercase tracking-[0.1em]">
                            {deptLabel}
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col items-center text-center">
                        <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
                          {member.name}
                        </h3>
                        <div className="w-8 h-[2px] bg-[#C8A96B] my-2" />
                        {member.designation && (
                          <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B59454] dark:text-[#C8A96B]">
                            {member.designation}
                          </p>
                        )}
                        {member.qualification && (
                          <p className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[11px] font-medium text-[#687887] dark:text-[#CBD5E1]">
                            <AcademicCapIcon className="w-3 h-3 text-[#C8A96B] shrink-0" />
                            <span className="truncate max-w-[180px]">
                              {member.qualification}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="px-3.5 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
                        {isConfirming ? (
                          <div className="w-full flex items-center justify-between gap-2">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleOnDelete(member)}
                              className="flex-1 inline-flex items-center justify-center px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                            >
                              {isDeleting ? "Deleting..." : "Confirm Delete"}
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => openEditForm(member)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors cursor-pointer"
                            >
                              <PencilSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              disabled={isDeleting}
                              aria-label={`Delete ${member.name}`}
                              onClick={() => setConfirmDeleteId(member.$id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default NkbgsFamilyPage;
