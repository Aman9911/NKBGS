"use client";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowTopRightOnSquareIcon,
  CheckIcon,
  ClipboardDocumentIcon,
  PhotoIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { useState } from "react";
import toast from "react-hot-toast";

const Card = ({ modals = [], handleDelete }) => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (event, text, id) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      toast.success("Image URL copied", { position: "top-right" });
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("Unable to copy URL", { position: "top-right" });
    }
  };

  if (!modals || modals.length === 0) {
    return (
      <div className="mt-6 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-2">
        <PhotoIcon className="w-8 h-8 text-[#C8A96B] mx-auto" />
        <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
          No images uploaded yet. Use the upload box above to add media.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {modals.map((modal, index) => {
        const fileId = modal.image || modal.$id || modal;
        const previewHref = imageUploadService.getPreview(fileId).href;
        const itemKey = modal.$id || `${fileId}-${index}`;
        const isCopied = copiedId === itemKey;

        return (
          <div
            key={itemKey}
            className="group rounded-[12px] overflow-hidden bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_20px_rgba(16,36,58,0.06)] hover:border-[#C8A96B] transition-all duration-200 flex flex-col"
          >
            {/* Contained Media Mat */}
            <div className="relative h-56 w-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border-b border-[#E5E0D5] dark:border-[#1E354D]">
              <Image
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                src={previewHref}
                alt={`Uploaded asset ${index + 1}`}
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
              />

              <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 font-nav text-[11px] font-semibold">
                #{String(index + 1).padStart(2, "0")}
              </span>

              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <a
                  href={previewHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open full image in new tab"
                  className="p-1.5 rounded-[8px] bg-white/95 dark:bg-[#10243A]/95 border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B] hover:border-[#C8A96B] shadow-sm transition-colors"
                >
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" />
                </a>
                {handleDelete && (
                  <button
                    type="button"
                    aria-label="Delete image"
                    onClick={() => handleDelete(modal)}
                    className="p-1.5 rounded-[8px] bg-white/95 dark:bg-[#10243A]/95 border border-rose-200 dark:border-rose-800/60 text-rose-600 dark:text-rose-400 hover:bg-rose-600 hover:text-white shadow-sm transition-colors cursor-pointer"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-3.5 flex items-center justify-between gap-2.5 bg-white dark:bg-[#10243A]">
              <span className="text-xs text-[#687887] dark:text-[#94A3B8] truncate font-mono">
                {previewHref}
              </span>
              <button
                type="button"
                onClick={(event) => handleCopy(event, previewHref, itemKey)}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <CheckIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <ClipboardDocumentIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
