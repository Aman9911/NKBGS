"use client";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  ArrowRightIcon,
  PencilSquareIcon,
  PhotoIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdCancel } from "react-icons/md";

const SportCard = ({
  id,
  image,
  title,
  handleOnDelete,
  path,
  badgeText,
  ctaText = "Explore Highlights",
  isConfirmingDelete = false,
  onRequestDelete,
  onCancelDelete,
  isDeleting = false,
}) => {
  const img = image ? imageUploadService.getPreview(image) : null;
  const href = `${path}/${id}`;
  const useAdminFooter = typeof onRequestDelete === "function";

  if (useAdminFooter) {
    return (
      <article className="group rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_4px_16px_rgba(16,36,58,0.04)] hover:shadow-[0_10px_26px_rgba(16,36,58,0.09)] hover:border-[#C8A96B] transition-all duration-200 overflow-hidden flex flex-col">
        <Link
          href={href}
          className="aspect-[4/3] w-full relative overflow-hidden bg-[#10243A] border-b border-[#E5E0D5] dark:border-[#1E354D] block"
        >
          {img?.href ? (
            <Image
              width={1200}
              height={900}
              src={img.href}
              alt={title || "NKBGS Activity"}
              className="object-cover object-top h-full w-full transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#C8A96B]/70">
              <PhotoIcon className="w-10 h-10" />
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#10243A]/65 via-transparent to-transparent" />

          {badgeText && (
            <span className="absolute left-3 bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#10243A]/90 border border-[#C8A96B]/60 font-nav text-[11px] font-semibold text-[#C8A96B] backdrop-blur-sm">
              {badgeText}
            </span>
          )}
        </Link>

        <div className="p-4 flex-1 flex flex-col justify-between gap-2">
          <div className="space-y-2">
            <div className="w-7 h-[2px] bg-[#C8A96B]" />
            <Link
              href={href}
              className="block font-serif text-lg font-bold text-[#10243A] dark:text-white group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors leading-snug line-clamp-2"
            >
              {title}
            </Link>
          </div>
        </div>

        <div className="px-3.5 py-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] bg-white/80 dark:bg-[#10243A]/80 flex items-center justify-between gap-2">
          {isConfirmingDelete ? (
            <div className="w-full flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => handleOnDelete?.(id)}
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
                <span>Manage</span>
              </Link>

              {handleOnDelete && (
                <button
                  type="button"
                  disabled={isDeleting}
                  aria-label={`Delete ${title || "item"}`}
                  onClick={() => onRequestDelete(id)}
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
  }

  return (
    <Link
      href={href}
      className="group cursor-pointer rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:shadow-[0_12px_30px_rgba(16,36,58,0.12)] hover:border-[#C8A96B] transition-all duration-[250ms] hover:-translate-y-1 overflow-hidden flex flex-col"
    >
      <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#10243A]">
        {img?.href && (
          <Image
            width={1200}
            height={900}
            src={img.href}
            alt={title || "NKBGS Activity"}
            className="object-cover object-top h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#10243A]/65 via-transparent to-transparent" />

        {badgeText && (
          <span className="absolute left-3 bottom-2.5 px-2.5 py-0.5 rounded-full bg-[#10243A]/90 border border-[#C8A96B]/60 font-nav text-[11px] font-semibold text-[#C8A96B] backdrop-blur-sm">
            {badgeText}
          </span>
        )}

        {handleOnDelete && (
          <button
            type="button"
            aria-label={`Delete ${title || "item"}`}
            className="absolute cursor-pointer top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 text-[#10243A] hover:bg-rose-600 hover:text-white flex items-center justify-center shadow transition-colors"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleOnDelete(id);
            }}
          >
            <MdCancel size={18} />
          </button>
        )}
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="w-7 h-[2px] bg-[#C8A96B] mb-2" />
          <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white group-hover:text-[#B59454] dark:group-hover:text-[#C8A96B] transition-colors leading-snug">
            {title}
          </h3>
        </div>

        <div className="pt-2 border-t border-[#E5E0D5]/70 dark:border-[#1E354D] flex items-center justify-between text-xs font-nav font-semibold text-[#687887] dark:text-[#94A3B8] group-hover:text-[#10243A] dark:group-hover:text-[#C8A96B] transition-colors">
          <span>{ctaText}</span>
          <ArrowRightIcon className="w-3.5 h-3.5 text-[#C8A96B] group-hover:translate-x-1 transition-transform duration-200" />
        </div>
      </div>
    </Link>
  );
};

export default SportCard;
