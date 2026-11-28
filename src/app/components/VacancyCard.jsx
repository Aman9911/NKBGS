"use client";
import {
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import React from "react";

const formatUpdatedDate = (isoDate) => {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const VacancyCard = ({
  post,
  index = 0,
  handleOnDelete,
  onEdit,
  isConfirmingDelete = false,
  onRequestDelete,
  onCancelDelete,
  isDeleting = false,
}) => {
  const formattedDate = formatUpdatedDate(post?.$updatedAt || post?.$createdAt);

  return (
    <article className="group rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-colors duration-200 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          <span className="w-10 h-10 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] font-nav text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C8A96B]">
                Open Position
              </span>
              {formattedDate && (
                <span className="font-nav text-[11px] font-medium text-[#687887] dark:text-[#94A3B8]">
                  Updated {formattedDate}
                </span>
              )}
            </div>

            <h3 className="font-serif text-lg sm:text-xl font-bold text-[#10243A] dark:text-white leading-snug">
              {post.post}
            </h3>

            <p className="text-sm sm:text-[15px] text-[#263445] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">
              {post.description}
            </p>
          </div>
        </div>

        {(onEdit || handleOnDelete) && (
          <div className="flex flex-wrap items-center justify-end gap-2 shrink-0">
            {onEdit && !isConfirmingDelete && (
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => onEdit(post)}
                aria-label={`Edit ${post.post}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
              >
                <PencilSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                <span>Edit</span>
              </button>
            )}

            {handleOnDelete &&
              (isConfirmingDelete ? (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={() => handleOnDelete(post.$id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isDeleting ? "Deleting..." : "Confirm"}
                  </button>
                  <button
                    type="button"
                    disabled={isDeleting}
                    onClick={onCancelDelete}
                    className="px-2.5 py-1.5 rounded-[8px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={isDeleting}
                  onClick={() =>
                    onRequestDelete
                      ? onRequestDelete(post.$id)
                      : handleOnDelete(post.$id)
                  }
                  aria-label={`Delete ${post.post}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default VacancyCard;
