"use client";
import ImageUpload from "@/app/components/inputs/ImageUpload";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import eventsService from "@/appwrite/appwriteEvents";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  CalendarDaysIcon,
  DocumentTextIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const AdminEvents = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openingId, setOpeningId] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ mode: "onBlur" });

  useEffect(() => {
    let active = true;
    eventsService
      .getEvents()
      .then((res) => {
        if (active && res?.documents) {
          setEvents(res.documents);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch events:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return events;
    return events.filter((item) =>
      `${item.date || ""} ${item.title || ""}`.toLowerCase().includes(q)
    );
  }, [events, searchQuery]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const uploaded = data.file
        ? await pdfUploadService.uploadFile(data.file)
        : null;
      const payload = {
        date: data.date,
        title: data.title,
        ...(uploaded ? { file: uploaded.$id } : {}),
      };
      const created = await eventsService.createEvents(payload);
      if (created) {
        setEvents((prev) => [created, ...prev]);
      }
      toast.success("Event published successfully", { position: "top-right" });
      reset();
      setShowForm(false);
    } catch (error) {
      console.error("Failed to create event:", error);
      toast.error("Failed to publish event", { position: "top-right" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (event) => {
    if (!event) return;
    if (event.file) {
      pdfUploadService.deleteFile(event.file);
    }
    eventsService.deleteEvents(event.$id);
    setEvents((prev) => prev.filter((e) => e.$id !== event.$id));
    toast.success("Event deleted successfully", { position: "top-right" });
  };

  const handlePreviewPdf = async (fileId, rowId) => {
    if (!fileId) return;
    setOpeningId(rowId);
    try {
      const fileDownload = await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open event PDF:", error);
      toast.error("Unable to open PDF circular.", { position: "top-right" });
    } finally {
      setOpeningId(null);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              School Chronicle
            </span>
            <div className="flex items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {showForm ? "Publish New Event" : "Upcoming Events & Notices"}
              </h2>
              {!loading && !showForm && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  {events.length} {events.length === 1 ? "Event" : "Events"}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!showForm && events.length > 0 && (
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search date or title..."
                  aria-label="Search events"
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

            <button
              type="button"
              onClick={() => {
                setShowForm((prev) => !prev);
                reset();
              }}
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
                  <span>Add New Event</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or List */}
        {showForm ? (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="date" className={labelClass}>
                  Event Date
                </label>
                <input
                  id="date"
                  type="text"
                  placeholder="e.g. 21 Sep"
                  {...register("date", { required: "Date is required" })}
                  className={inputClass}
                />
                {errors.date && (
                  <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
                    {errors.date.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="title" className={labelClass}>
                  Event Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="Enter announcement or event title"
                  {...register("title", { required: "Title is required" })}
                  className={inputClass}
                />
                {errors.title && (
                  <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
                    {errors.title.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <span className={labelClass}>Circular / Attachment (PDF)</span>
              <Controller
                name="file"
                control={control}
                render={({ field: { onChange } }) => (
                  <ImageUpload
                    onChange={onChange}
                    accept="application/pdf,.pdf"
                  />
                )}
              />
            </div>

            <div className="pt-2 flex items-center gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[8px] bg-[#10243A] dark:bg-[#C8A96B] text-[#C8A96B] dark:text-[#10243A] border border-[#C8A96B]/60 hover:opacity-90 font-nav text-xs sm:text-sm font-semibold transition-opacity disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? "Publishing..." : "Publish Event"}
              </button>
              <button
                type="button"
                onClick={() => {
                  reset();
                  setShowForm(false);
                }}
                className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : loading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]"
              >
                <div className="flex items-center gap-4 flex-1">
                  <SkeletonBlock className="h-11 w-20 rounded-[8px] shrink-0" />
                  <SkeletonBlock className="h-5 w-2/3" />
                </div>
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-8 w-24 rounded-[7px]" />
                  <SkeletonBlock className="h-8 w-8 rounded-[7px]" />
                </div>
              </div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-2">
            <CalendarDaysIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No events or circulars published yet.
            </p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No events match &ldquo;{searchQuery}&rdquo;.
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
            {filteredEvents.map((event) => {
              const isOpening = openingId === event.$id;
              return (
                <div
                  key={event.$id}
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors duration-200"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="shrink-0 min-w-[84px] px-3 py-2.5 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] font-nav text-xs font-semibold text-center leading-tight">
                      {event.date}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-[#10243A] dark:text-white leading-snug">
                      {event.title}
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-2 shrink-0">
                    {event.file && (
                      <button
                        type="button"
                        disabled={isOpening}
                        onClick={() => handlePreviewPdf(event.file, event.$id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        <DocumentTextIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                        <span>{isOpening ? "Opening..." : "Preview PDF"}</span>
                        <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                      </button>
                    )}

                    <button
                      type="button"
                      aria-label={`Delete ${event.title}`}
                      onClick={() => handleDelete(event)}
                      className="p-2 rounded-[8px] bg-white dark:bg-[#10243A] border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminEvents;
