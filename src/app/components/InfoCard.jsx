"use client";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  PencilSquareIcon,
  PhotoIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const InfoCard = ({
  data,
  handleOnDelete,
  path,
  isConfirmingDelete = false,
  onRequestDelete,
  onCancelDelete,
  isDeleting = false,
}) => {
  const fileId = data?.thumbnail || (typeof data === "string" ? data : null);
  const thumbnail = fileId ? imageUploadService.getPreview(fileId) : null;
  const title =
    data?.title || `${data?.class || ""} ${data?.examType || ""}`.trim();
  const href = `${path}/${data.$id}`;
  const useInlineConfirm = typeof onRequestDelete === "function";

  return (
    <article className="group rounded-[12px] overflow-hidden bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_26px_rgba(16,36,58,0.09)] hover:border-[#C8A96B] transition-all duration-200 flex flex-col">
      <Link
        href={href}
        className="relative aspect-[4/3] w-full overflow-hidden bg-white dark:bg-[#10243A] border-b border-[#E5E0D5] dark:border-[#1E354D] block"
      >
        {thumbnail?.href ? (
          <Image
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            src={thumbnail.href}
            alt={title || "Item preview"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#C8A96B]/70">
            <PhotoIcon className="w-10 h-10" />
          </div>
        )}
      </Link>

      <div className="p-4 flex-1 flex flex-col justify-between gap-2">
        <div className="space-y-2">
          <div className="w-7 h-[2px] bg-[#C8A96B]" />
          <Link
            href={href}
            className="block font-serif text-base sm:text-lg font-bold text-[#10243A] dark:text-white group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors leading-snug line-clamp-2"
          >
            {title}
          </Link>
        </div>
      </div>

      <div className="px-3.5 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
        {useInlineConfirm && isConfirmingDelete ? (
          <div className="w-full flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => handleOnDelete(data)}
              className="flex-1 inline-flex items-center justify-center px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
            >
              {isDeleting ? "Deleting..." : "Confirm Delete"}
            </button>
            <button
              type="button"
              disabled={isDeleting}
              onClick={onCancelDelete}
              className="px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors"
            >
              <PencilSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              <span>Edit</span>
            </Link>

            {handleOnDelete && (
              <button
                type="button"
                disabled={isDeleting}
                aria-label={`Delete ${title || "item"}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (useInlineConfirm) {
                    onRequestDelete(data.$id);
                  } else {
                    handleOnDelete(data);
                  }
                }}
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
};

export default InfoCard;
