"use client";
import imageUploadService from "@/appwrite/imageUploadService";
import pdfUploadService from "@/appwrite/pdfUploadService";
import {
  ArrowTopRightOnSquareIcon,
  DocumentTextIcon,
  PhotoIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import React, { memo, useState } from "react";
import toast from "react-hot-toast";

const formatPublishedDate = (isoDate) => {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const Card = ({ development = [], handleDelete, useImageBucket = false }) => {
  const [openingId, setOpeningId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleFilePreview = async (fileId, rowKey) => {
    if (!fileId) {
      toast.error("Document file not available.", { position: "top-right" });
      return;
    }
    setOpeningId(rowKey);
    try {
      const fileDownload = useImageBucket
        ? imageUploadService.getPreview(fileId)
        : await pdfUploadService.getFileDownload(fileId);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Failed to open document:", error);
      toast.error("Unable to open document. Please try again.", {
        position: "top-right",
      });
    } finally {
      setOpeningId(null);
    }
  };

  const handleConfirmDelete = async (data, rowKey) => {
    if (!handleDelete) return;
    setDeletingId(rowKey);
    try {
      await handleDelete(data);
      setConfirmId(null);
    } finally {
      setDeletingId(null);
    }
  };

  if (!development || development.length === 0) {
    return (
      <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-2">
        <DocumentTextIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
        <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
          No documents uploaded yet.
        </p>
      </div>
    );
  }

  const DocIcon = useImageBucket ? PhotoIcon : DocumentTextIcon;
  const docTypeLabel = useImageBucket ? "Image File" : "PDF Document";
  const previewLabel = useImageBucket ? "Preview Image" : "Preview PDF";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {development.map((data, index) => {
        const fileId = data.link || data.pdfData;
        const rowKey = data.$id || `${index}`;
        const isOpening = openingId === rowKey;
        const isConfirming = confirmId === rowKey;
        const isDeleting = deletingId === rowKey;
        const displayName = (data.name || "Document").replace(/\.[^/.]+$/, "");
        const publishedDate = formatPublishedDate(data.$createdAt);

        return (
          <article
            key={rowKey}
            className="group rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_24px_rgba(16,36,58,0.09)] transition-all duration-200 p-4 flex flex-col justify-between gap-4"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="w-11 h-11 rounded-[10px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                <DocIcon className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                    {docTypeLabel}
                  </span>
                  {publishedDate && (
                    <span className="font-nav text-[10px] font-medium text-[#687887] dark:text-[#94A3B8]">
                      · {publishedDate}
                    </span>
                  )}
                </div>
                <h3
                  title={displayName}
                  className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug line-clamp-2 mt-1"
                >
                  {displayName}
                </h3>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-between gap-2">
              {isConfirming ? (
                <div className="w-full flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => handleConfirmDelete(data, rowKey)}
                    className="flex-1 px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isDeleting ? "Deleting..." : "Confirm Delete"}
                  </button>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => setConfirmId(null)}
                    className="px-2.5 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <span className="font-nav text-[11px] font-semibold text-[#687887] dark:text-[#94A3B8]">
                      #{String(index + 1).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      disabled={isOpening || isDeleting}
                      onClick={() => handleFilePreview(fileId, rowKey)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <span>{isOpening ? "Opening..." : previewLabel}</span>
                      <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    </button>
                  </div>

                  {handleDelete && (
                    <button
                      type="button"
                      disabled={isDeleting}
                      aria-label={`Delete ${displayName}`}
                      onClick={() => setConfirmId(rowKey)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default memo(Card);
