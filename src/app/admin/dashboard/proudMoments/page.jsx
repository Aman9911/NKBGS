"use client";
import ProudMomentCard from "@/app/components/client/ProudMomentCard";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import proudMomentsService from "@/appwrite/appwriteProudMoments";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowTopRightOnSquareIcon,
  CalendarDaysIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  PlusIcon,
  TrophyIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const getYear = (isoDate) => {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return String(parsed.getFullYear());
};

const formatDatePreview = (isoDate) => {
  if (!isoDate) return "Event Date";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const ProudMoments = () => {
  const [proud, setProud] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState("");
  const [selectedPreview, setSelectedPreview] = useState(null);
  const [selectedYear, setSelectedYear] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
    control,
    watch,
  } = useForm({
    mode: "onBlur",
    defaultValues: {
      date: "",
      hostSchool: "",
      eventName: "",
      participants: "",
      prize: "",
      image: undefined,
    },
  });

  const watchedDate = watch("date");
  const watchedHost = watch("hostSchool");
  const watchedEvent = watch("eventName");
  const watchedParticipants = watch("participants");
  const watchedPrize = watch("prize");
  const watchedImage = watch("image");

  useEffect(() => {
    if (!(watchedImage instanceof File)) {
      setSelectedPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(watchedImage);
    setSelectedPreview(url);
    setImageError("");
    return () => URL.revokeObjectURL(url);
  }, [watchedImage]);

  const loadProudMoments = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await proudMomentsService.getProudMoments();
      const sorted = [...(data?.documents || [])].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );
      setProud(sorted);
    } catch (error) {
      console.error("Failed to fetch proud moments:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProudMoments();
  }, [loadProudMoments]);

  const years = useMemo(() => {
    const set = new Set();
    proud.forEach((item) => {
      const yr = getYear(item.date);
      if (yr) set.add(yr);
    });
    return ["All", ...Array.from(set).sort((a, b) => Number(b) - Number(a))];
  }, [proud]);

  const filteredMoments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return proud.filter((item) => {
      if (selectedYear !== "All" && getYear(item.date) !== selectedYear) {
        return false;
      }
      if (!q) return true;
      return `${item.hostSchool || ""} ${item.eventName || ""} ${
        item.participants || ""
      } ${item.prize || ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [proud, selectedYear, searchQuery]);

  const closeForm = () => {
    setShowForm(false);
    setImageError("");
    reset();
  };

  const onSubmit = async (data) => {
    if (!(data.image instanceof File)) {
      setImageError("Please select an achievement photo");
      return;
    }

    setIsSubmitting(true);
    try {
      const uploaded = await imageUploadService.uploadFile(data.image);
      if (!uploaded?.$id) {
        throw new Error("Image upload failed");
      }

      const created = await proudMomentsService.createProudMoments({
        date: data.date,
        hostSchool: data.hostSchool.trim(),
        eventName: data.eventName.trim(),
        participants: data.participants.trim(),
        prize: data.prize.trim(),
        image: uploaded.$id,
      });

      if (created) {
        setProud((prev) =>
          [created, ...prev].sort(
            (a, b) => new Date(b.date) - new Date(a.date)
          )
        );
      }

      toast.success("Proud moment published successfully", {
        position: "top-right",
      });
      closeForm();
    } catch (error) {
      console.error("Failed to create proud moment:", error);
      toast.error("Failed to publish proud moment", { position: "top-right" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (data) => {
    if (!data?.$id) return;
    setDeletingId(data.$id);
    try {
      const ok = await proudMomentsService.deleteProudMoments(data.$id);
      if (!ok) {
        toast.error("Failed to delete proud moment", {
          position: "top-right",
        });
        return;
      }
      if (data.image) {
        imageUploadService.deleteFile(data.image).catch(() => {});
      }
      setProud((prev) => prev.filter((item) => item.$id !== data.$id));
      setConfirmDeleteId(null);
      toast.success("Proud moment deleted successfully", {
        position: "top-right",
      });
    } catch (error) {
      console.error("Failed to delete proud moment:", error);
      toast.error("Failed to delete proud moment", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  const previewParticipants = (watchedParticipants || "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const previewPrizes = (watchedPrize || "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Student Achievements
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {showForm ? "Publish Proud Moment" : "Published Proud Moments"}
              </h2>
              {!loading && !showForm && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {proud.length}{" "}
                    {proud.length === 1 ? "Accolade" : "Accolades"}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {!showForm && (
              <Link
                href="/proudMoments"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors"
              >
                <span>Public Page</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                if (showForm) {
                  closeForm();
                } else {
                  setConfirmDeleteId(null);
                  setShowForm(true);
                }
              }}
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
                  <span>Add New Accolade</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or Directory */}
        {showForm ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-7 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="date" className={labelClass}>
                    Event Date
                  </label>
                  <input
                    id="date"
                    type="date"
                    {...register("date", { required: "Date is required" })}
                    className={inputClass}
                  />
                  {errors.date && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="hostSchool" className={labelClass}>
                    Host School / Organisation
                  </label>
                  <input
                    id="hostSchool"
                    type="text"
                    placeholder="e.g. Delhi Directorate of Education (DOE)"
                    {...register("hostSchool", {
                      required: "Host school or organisation is required",
                      validate: (v) =>
                        v.trim().length > 0 || "Host name cannot be blank",
                    })}
                    className={inputClass}
                  />
                  {errors.hostSchool && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors.hostSchool.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="eventName" className={labelClass}>
                    Competition / Event Name
                  </label>
                  <input
                    id="eventName"
                    type="text"
                    placeholder="e.g. Center Level Science Exhibition"
                    {...register("eventName", {
                      required: "Event name is required",
                      validate: (v) =>
                        v.trim().length > 0 || "Event name cannot be blank",
                    })}
                    className={inputClass}
                  />
                  {errors.eventName && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors.eventName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="prize" className={labelClass}>
                    Result / Position
                  </label>
                  <input
                    id="prize"
                    type="text"
                    placeholder="e.g. First Prize, Second Position"
                    {...register("prize", {
                      required: "Result is required",
                      validate: (v) =>
                        v.trim().length > 0 || "Result cannot be blank",
                    })}
                    className={inputClass}
                  />
                  {errors.prize && (
                    <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                      {errors.prize.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="participants" className={labelClass}>
                  Participants
                </label>
                <textarea
                  id="participants"
                  rows={2}
                  placeholder="e.g. Deepansh Gahlot (IX), Kartikeya (IX)"
                  {...register("participants", {
                    required: "Participants are required",
                    validate: (v) =>
                      v.trim().length > 0 || "Participants cannot be blank",
                  })}
                  className={`${inputClass} resize-y`}
                />
                <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-1">
                  Separate multiple participant names with commas (<code>,</code>
                  ).
                </p>
                {errors.participants && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1 font-medium">
                    {errors.participants.message}
                  </p>
                )}
              </div>

              <div>
                <span className={labelClass}>Achievement Photo</span>
                <Controller
                  name="image"
                  control={control}
                  render={({ field: { onChange } }) => (
                    <ImageUpload onChange={onChange} accept="image/*" />
                  )}
                />
                {imageError && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {imageError}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? "Publishing..." : "Publish Accolade"}
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => {
                    reset();
                    setImageError("");
                  }}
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

            {/* Live Accolade Preview */}
            <aside className="lg:col-span-5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                  Live Accolade Preview
                </span>
                <span className="inline-flex items-center gap-1 font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                  <CalendarDaysIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  {formatDatePreview(watchedDate)}
                </span>
              </div>

              <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-5 space-y-3.5">
                {selectedPreview ? (
                  <div className="relative aspect-[16/9] w-full rounded-[8px] overflow-hidden bg-[#10243A]">
                    <Image
                      fill
                      sizes="400px"
                      src={selectedPreview}
                      alt="Achievement preview"
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ) : (
                  <div className="aspect-[16/9] w-full rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-dashed border-[#E5E0D5] dark:border-[#1E354D] flex flex-col items-center justify-center gap-1.5 text-[#8A96A3]">
                    <PhotoIcon className="w-8 h-8 text-[#C8A96B]" />
                    <span className="font-nav text-[11px]">
                      Achievement Photo Preview
                    </span>
                  </div>
                )}

                <div>
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
                    {watchedEvent?.trim() || "Competition / Event Name"}
                  </h3>
                  <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                    {watchedHost?.trim() || "Host School / Organisation"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(previewPrizes.length > 0
                    ? previewPrizes
                    : ["Result / Position"]
                  ).map((p, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]"
                    >
                      <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                      <span>{p}</span>
                    </span>
                  ))}
                </div>

                {previewParticipants.length > 0 && (
                  <ul className="space-y-1 text-xs text-[#263445] dark:text-[#CBD5E1] pt-2 border-t border-[#E5E0D5] dark:border-[#1E354D]">
                    {previewParticipants.map((name, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
                        <span>{name}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </aside>
          </div>
        ) : (
          <>
            {/* Year Filter & Search Toolbar */}
            {!loading && !fetchError && proud.length > 0 && (
              <div className="rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div
                  role="group"
                  aria-label="Filter accolades by year"
                  className="flex flex-wrap items-center gap-1.5"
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
                            ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                            : "bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-[#CBD5E1] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-white"
                        }`}
                      >
                        {yr === "All" ? "All Years" : yr}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                  <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search event, host, student, or prize..."
                    aria-label="Search proud moments"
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

            {/* Content Area */}
            {loading ? (
              <div className="rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden">
                <div className="bg-[#10243A] px-5 py-3.5 flex justify-between gap-4">
                  {[1, 2, 3, 4, 5].map((col) => (
                    <SkeletonBlock key={col} darkSurface className="h-4 w-24" />
                  ))}
                </div>
                <div className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D] p-5 space-y-4">
                  {[1, 2, 3, 4].map((row) => (
                    <div
                      key={row}
                      className="pt-4 first:pt-0 grid grid-cols-5 gap-4 items-center"
                    >
                      <SkeletonBlock className="h-4 w-24" />
                      <SkeletonBlock className="h-5 w-full" />
                      <SkeletonBlock className="h-4 w-3/4" />
                      <SkeletonBlock className="h-6 w-28 rounded-full" />
                      <SkeletonBlock className="h-8 w-32 rounded-[7px] ml-auto" />
                    </div>
                  ))}
                </div>
              </div>
            ) : fetchError ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <TrophyIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    Unable to Load Proud Moments
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                    There was a network issue loading student achievements.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadProudMoments}
                  className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  Try Again
                </button>
              </div>
            ) : proud.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
                <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
                  <TrophyIcon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                    No Achievements Published Yet
                  </h3>
                  <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                    Publish inter-school competition results and accolades to
                    showcase them on the Proud Moments page.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <PlusIcon className="w-4 h-4" />
                  <span>Add First Accolade</span>
                </button>
              </div>
            ) : filteredMoments.length === 0 ? (
              <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                  No achievements match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedYear("All");
                    setSearchQuery("");
                  }}
                  className="px-4 py-1.5 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <ProudMomentCard
                proud={filteredMoments}
                handleDelete={handleDelete}
                confirmDeleteId={confirmDeleteId}
                onRequestDelete={(id) => setConfirmDeleteId(id)}
                onCancelDelete={() => setConfirmDeleteId(null)}
                deletingId={deletingId}
              />
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default ProudMoments;
