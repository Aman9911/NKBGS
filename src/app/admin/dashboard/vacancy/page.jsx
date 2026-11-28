"use client";
import VacancyCard from "@/app/components/VacancyCard";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import vacancyService from "@/appwrite/appwriteVacancy";
import {
  ArrowTopRightOnSquareIcon,
  BriefcaseIcon,
  EnvelopeIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const Vacancy = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    reset,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: { post: "", description: "" },
  });

  const watchedPost = watch("post");
  const watchedDescription = watch("description");

  const loadVacancies = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await vacancyService.getVacancy();
      setPosts(data?.documents || []);
    } catch (error) {
      console.error("Failed to fetch vacancies:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVacancies();
  }, [loadVacancies]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((item) =>
      `${item.post || ""} ${item.description || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [posts, searchQuery]);

  const openCreateForm = () => {
    setEditingPost(null);
    reset({ post: "", description: "" });
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const openEditForm = (vacancy) => {
    setEditingPost(vacancy);
    reset({
      post: vacancy.post || "",
      description: vacancy.description || "",
    });
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingPost(null);
    reset({ post: "", description: "" });
  };

  const onSubmit = async (formData) => {
    const payload = {
      post: formData.post.trim(),
      description: formData.description.trim(),
    };
    setIsSubmitting(true);
    try {
      if (editingPost) {
        const updated = await vacancyService.updateVacancy(
          editingPost.$id,
          payload
        );
        if (updated) {
          setPosts((prev) =>
            prev.map((item) => (item.$id === editingPost.$id ? updated : item))
          );
        }
        toast.success("Vacancy updated successfully", {
          position: "top-right",
        });
      } else {
        const created = await vacancyService.createVacancy(payload);
        if (created) {
          setPosts((prev) => [created, ...prev]);
        }
        toast.success("Vacancy published successfully", {
          position: "top-right",
        });
      }
      closeForm();
    } catch (error) {
      console.error("Failed to save vacancy:", error);
      toast.error(
        editingPost
          ? "Failed to update vacancy"
          : "Failed to publish vacancy",
        { position: "top-right" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOnDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    try {
      const ok = await vacancyService.deleteVacancy(id);
      if (!ok) {
        toast.error("Failed to delete vacancy", { position: "top-right" });
        return;
      }
      setPosts((prev) => prev.filter((post) => post.$id !== id));
      setConfirmDeleteId(null);
      toast.success("Vacancy deleted successfully", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Failed to delete vacancy:", error);
      toast.error("Failed to delete vacancy", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  const formHeading = editingPost
    ? "Edit Vacancy"
    : showForm
      ? "Publish New Vacancy"
      : "Open Faculty & Staff Vacancies";

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Recruitment Desk
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {formHeading}
              </h2>
              {!loading && !showForm && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <BriefcaseIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {posts.length}{" "}
                    {posts.length === 1 ? "Position" : "Positions"}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!showForm && posts.length > 0 && (
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search role or eligibility..."
                  aria-label="Search vacancies"
                  className="w-full pl-9 pr-8 py-2 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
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

            {!showForm && (
              <Link
                href="/vacancy"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors shrink-0"
              >
                <span>Careers Page</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}

            <button
              type="button"
              onClick={showForm ? closeForm : openCreateForm}
              className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] font-nav text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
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
                  <span>Add New Vacancy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or List */}
        {showForm ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-7 space-y-5"
            >
              <div>
                <label htmlFor="post" className={labelClass}>
                  Role / Post Title
                </label>
                <input
                  id="post"
                  type="text"
                  placeholder="e.g. PGT Economics, Special Educator, Art Teacher"
                  {...register("post", {
                    required: "Role title is required",
                    validate: (value) =>
                      value.trim().length > 0 || "Role title cannot be blank",
                  })}
                  className={inputClass}
                />
                {errors.post && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {errors.post.message}
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="description"
                    className="font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]"
                  >
                    Eligibility &amp; Qualification Requirements
                  </label>
                  <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                    {(watchedDescription || "").length} chars
                  </span>
                </div>
                <textarea
                  id="description"
                  rows={5}
                  placeholder="Describe required degrees, certifications (e.g. B.Ed, CTET, RCI), and minimum years of teaching experience."
                  {...register("description", {
                    required: "Eligibility description is required",
                    validate: (value) =>
                      value.trim().length > 0 ||
                      "Eligibility description cannot be blank",
                  })}
                  className={`${inputClass} resize-y min-h-[128px] leading-relaxed`}
                />
                {errors.description && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting
                    ? editingPost
                      ? "Saving..."
                      : "Publishing..."
                    : editingPost
                      ? "Save Changes"
                      : "Publish Vacancy"}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() =>
                    reset(
                      editingPost
                        ? {
                            post: editingPost.post || "",
                            description: editingPost.description || "",
                          }
                        : { post: "", description: "" }
                    )
                  }
                  className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Reset
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={closeForm}
                  className="px-4 py-2.5 rounded-[8px] bg-transparent text-xs font-nav font-semibold text-[#687887] dark:text-[#94A3B8] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Live Public Preview */}
            <aside className="lg:col-span-5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                  Live Careers Preview
                </span>
                <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                  Public Card
                </span>
              </div>

              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-bold flex items-center justify-center shrink-0">
                      01
                    </span>
                    <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                      Open Position
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-[11px] font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    <EnvelopeIcon className="w-3 h-3" />
                    <span>Apply via Email</span>
                  </span>
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#10243A] dark:text-white leading-snug">
                  {watchedPost?.trim() || "Position Title"}
                </h3>

                <div className="w-9 h-[2px] bg-[#C8A96B] my-2.5" />

                <p className="text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">
                  {watchedDescription?.trim() ||
                    "Eligibility criteria, qualifications, and minimum experience details will appear here."}
                </p>
              </div>
            </aside>
          </div>
        ) : loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((row) => (
              <div
                key={row}
                className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4 flex-1">
                  <SkeletonBlock className="w-10 h-10 rounded-[8px] shrink-0" />
                  <div className="space-y-2.5 flex-1">
                    <SkeletonBlock className="h-3 w-28" />
                    <SkeletonBlock className="h-5 w-1/3" />
                    <SkeletonBlock className="h-4 w-5/6" />
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <SkeletonBlock className="h-8 w-16 rounded-[8px]" />
                  <SkeletonBlock className="h-8 w-20 rounded-[8px]" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <BriefcaseIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load Vacancies
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue fetching faculty and staff openings.
              </p>
            </div>
            <button
              type="button"
              onClick={loadVacancies}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <BriefcaseIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                No Open Vacancies Published
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                Publish faculty or staff openings to display them immediately on
                the public Careers page.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Add First Vacancy</span>
            </button>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No vacancies match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPosts.map((post, index) => (
              <VacancyCard
                key={post.$id}
                post={post}
                index={index}
                onEdit={openEditForm}
                handleOnDelete={handleOnDelete}
                isConfirmingDelete={confirmDeleteId === post.$id}
                onRequestDelete={(id) => setConfirmDeleteId(id)}
                onCancelDelete={() => setConfirmDeleteId(null)}
                isDeleting={deletingId === post.$id}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Vacancy;
