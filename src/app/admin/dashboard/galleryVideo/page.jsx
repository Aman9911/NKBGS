"use client";
import { SkeletonMediaCard } from "@/app/components/ui/Skeleton";
import galleryVideoService from "@/appwrite/appwriteGalleryVideo";
import {
  ArrowTopRightOnSquareIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlayCircleIcon,
  PlusIcon,
  TrashIcon,
  VideoCameraIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

const extractYouTubeId = (rawValue) => {
  const value = (rawValue || "").trim();
  if (!value) return null;
  if (YOUTUBE_ID_REGEX.test(value)) return value;

  const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(normalized);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && YOUTUBE_ID_REGEX.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = url.searchParams.get("v");
      if (watchId && YOUTUBE_ID_REGEX.test(watchId)) return watchId;

      const segments = url.pathname.split("/").filter(Boolean);
      if (
        segments.length >= 2 &&
        ["embed", "shorts", "live", "v"].includes(segments[0]) &&
        YOUTUBE_ID_REGEX.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
};

const inputClass =
  "w-full px-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-200";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const GalleryVideo = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingVideo, setEditingVideo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
    defaultValues: { title: "", videoLink: "" },
  });

  const watchedTitle = watch("title");
  const watchedLink = watch("videoLink");
  const previewVideoId = useMemo(
    () => extractYouTubeId(watchedLink),
    [watchedLink]
  );

  const loadVideos = useCallback(async () => {
    setLoading(true);
    setFetchError(false);
    try {
      const data = await galleryVideoService.getVideo();
      setVideos([...(data?.documents || [])].reverse());
    } catch (error) {
      console.error("Failed to fetch gallery videos:", error);
      setFetchError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVideos();
  }, [loadVideos]);

  const filteredVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return videos;
    return videos.filter((item) =>
      (item.title || "").toLowerCase().includes(query)
    );
  }, [videos, searchQuery]);

  const openCreateForm = () => {
    setEditingVideo(null);
    reset({ title: "", videoLink: "" });
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingVideo(item);
    reset({
      title: item.title || "",
      videoLink: item.videoLink
        ? `https://www.youtube.com/watch?v=${item.videoLink}`
        : "",
    });
    setConfirmDeleteId(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingVideo(null);
    reset({ title: "", videoLink: "" });
  };

  const onSubmit = async (formData) => {
    const parsedId = extractYouTubeId(formData.videoLink);
    if (!parsedId) {
      toast.error("Please enter a valid YouTube link or video ID", {
        position: "top-right",
      });
      return;
    }

    const payload = {
      title: formData.title.trim(),
      videoLink: parsedId,
    };

    setIsSubmitting(true);
    try {
      if (editingVideo) {
        const updated = await galleryVideoService.updateVideo(
          editingVideo.$id,
          payload
        );
        if (updated) {
          setVideos((prev) =>
            prev.map((item) =>
              item.$id === editingVideo.$id ? updated : item
            )
          );
        }
        toast.success("Video updated successfully", {
          position: "top-right",
        });
      } else {
        const created = await galleryVideoService.createVideo(payload);
        if (created) {
          setVideos((prev) => [created, ...prev]);
        }
        toast.success("Video published successfully", {
          position: "top-right",
        });
      }
      closeForm();
    } catch (error) {
      console.error("Failed to save gallery video:", error);
      toast.error(
        editingVideo ? "Failed to update video" : "Failed to publish video",
        { position: "top-right" }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!id) return;
    setDeletingId(id);
    try {
      const ok = await galleryVideoService.deleteVideo(id);
      if (!ok) {
        toast.error("Failed to delete video", { position: "top-right" });
        return;
      }
      setVideos((prev) => prev.filter((item) => item.$id !== id));
      setConfirmDeleteId(null);
      toast.success("Video deleted successfully", { position: "top-right" });
    } catch (error) {
      console.error("Failed to delete gallery video:", error);
      toast.error("Failed to delete video", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  const headingTitle = editingVideo
    ? "Edit Video"
    : showForm
      ? "Publish New Video"
      : "Published Campus Videos";

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Campus Media
            </span>
            <div className="flex flex-wrap items-center gap-3 mt-0.5">
              <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white">
                {headingTitle}
              </h2>
              {!loading && !showForm && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <VideoCameraIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                  <span>
                    {videos.length}{" "}
                    {videos.length === 1 ? "Video" : "Videos"}
                  </span>
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!showForm && videos.length > 0 && (
              <div className="relative w-full sm:w-64">
                <MagnifyingGlassIcon className="w-4 h-4 text-[#687887] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos by title..."
                  aria-label="Search videos"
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
                href="/gallery/video"
                target="_blank"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors shrink-0"
              >
                <span>Public Gallery</span>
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
                  <span>Add New Video</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Form or Grid */}
        {showForm ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <label htmlFor="title" className={labelClass}>
                  Video Title
                </label>
                <input
                  id="title"
                  type="text"
                  placeholder="e.g. Children's Day Performance by Teachers"
                  {...register("title", {
                    required: "Video title is required",
                    validate: (v) =>
                      v.trim().length > 0 || "Video title cannot be blank",
                  })}
                  className={inputClass}
                />
                {errors.title && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="videoLink" className={labelClass}>
                  YouTube Link or Video ID
                </label>
                <input
                  id="videoLink"
                  type="text"
                  placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                  {...register("videoLink", {
                    required: "YouTube link or video ID is required",
                    validate: (v) =>
                      Boolean(extractYouTubeId(v)) ||
                      "Enter a valid YouTube URL (watch, youtu.be, shorts) or 11-character ID",
                  })}
                  className={inputClass}
                />
                <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-1.5">
                  Supports standard YouTube links, <code>youtu.be</code> short
                  links, Shorts URLs, or an 11-character video ID.
                </p>
                {errors.videoLink && (
                  <p className="text-rose-600 dark:text-rose-400 text-xs mt-1.5 font-medium">
                    {errors.videoLink.message}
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
                    ? editingVideo
                      ? "Saving..."
                      : "Publishing..."
                    : editingVideo
                      ? "Save Changes"
                      : "Publish Video"}
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={closeForm}
                  className="px-4 py-2.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-nav font-semibold text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Live Embed Preview */}
            <aside className="lg:col-span-6 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                  Live Video Preview
                </span>
                {previewVideoId && (
                  <span className="font-nav text-[11px] text-[#687887] dark:text-[#94A3B8]">
                    ID: {previewVideoId}
                  </span>
                )}
              </div>

              <div className="rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)]">
                {previewVideoId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${previewVideoId}`}
                    title={watchedTitle?.trim() || "YouTube Preview"}
                    className="w-full aspect-video bg-[#10243A]"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full aspect-video bg-[#10243A]/95 flex flex-col items-center justify-center gap-2 text-[#CBD5E1] px-4 text-center">
                    <PlayCircleIcon className="w-11 h-11 text-[#C8A96B]" />
                    <p className="font-nav text-xs font-medium text-[#CBD5E1]">
                      Paste a valid YouTube link to preview the embedded player
                    </p>
                  </div>
                )}

                <div className="p-4 space-y-1.5">
                  <div className="w-7 h-[2px] bg-[#C8A96B]" />
                  <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug">
                    {watchedTitle?.trim() || "Video Title"}
                  </h3>
                </div>
              </div>
            </aside>
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, index) => (
              <SkeletonMediaCard key={index} aspectClass="aspect-video" />
            ))}
          </div>
        ) : fetchError ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <VideoCameraIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                Unable to Load Videos
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
                There was a network issue loading the campus video gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={loadVideos}
              className="px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]/50 hover:bg-[#C8A96B] hover:text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        ) : videos.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <div className="mx-auto w-11 h-11 rounded-full bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
              <VideoCameraIcon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white">
                No Videos Published Yet
              </h3>
              <p className="text-sm text-[#687887] dark:text-[#94A3B8] max-w-md mx-auto">
                Publish YouTube campus highlights, annual day clips, and student
                performances to display them on the Video Gallery.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#C8A96B] hover:bg-[#B59454] text-[#10243A] font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              <PlusIcon className="w-4 h-4" />
              <span>Add First Video</span>
            </button>
          </div>
        ) : filteredVideos.length === 0 ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-8 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              No videos match &ldquo;{searchQuery}&rdquo;.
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
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredVideos.map((item) => {
              const isConfirming = confirmDeleteId === item.$id;
              const isDeleting = deletingId === item.$id;

              return (
                <article
                  key={item.$id}
                  className="rounded-[12px] overflow-hidden bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_26px_rgba(16,36,58,0.09)] transition-all duration-200 flex flex-col"
                >
                  <div className="w-full aspect-video bg-[#10243A] border-b border-[#E5E0D5] dark:border-[#1E354D]">
                    <iframe
                      loading="lazy"
                      src={`https://www.youtube.com/embed/${item.videoLink}`}
                      title={item.title || "YouTube video player"}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="w-7 h-[2px] bg-[#C8A96B]" />
                      <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                    </div>

                    <a
                      href={`https://www.youtube.com/watch?v=${item.videoLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 self-start font-nav text-[11px] font-semibold text-[#687887] dark:text-[#94A3B8] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors"
                    >
                      <span>Open on YouTube</span>
                      <ArrowTopRightOnSquareIcon className="w-3 h-3 text-[#C8A96B]" />
                    </a>
                  </div>

                  <div className="px-4 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
                    {isConfirming ? (
                      <div className="w-full flex items-center justify-between gap-2">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDelete(item.$id)}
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
                          onClick={() => openEditForm(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors cursor-pointer"
                        >
                          <PencilSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          disabled={isDeleting}
                          aria-label={`Delete ${item.title}`}
                          onClick={() => setConfirmDeleteId(item.$id)}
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
      </section>
    </div>
  );
};

export default GalleryVideo;
