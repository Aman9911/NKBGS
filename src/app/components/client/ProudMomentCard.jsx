"use client";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import imageUploadService from "@/appwrite/imageUploadService";
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  ArrowPathIcon,
  ArrowTopRightOnSquareIcon,
  CalendarDaysIcon,
  PhotoIcon,
  TrashIcon,
  TrophyIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import React, { Fragment, useState } from "react";

const formatDate = (isoDate) => {
  if (!isoDate) return "—";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
};

const splitCommaValues = (value) =>
  (value || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

const ProudMomentCard = ({
  proud = [],
  handleDelete,
  confirmDeleteId = null,
  onRequestDelete,
  onCancelDelete,
  deletingId = null,
}) => {
  const [previewMoment, setPreviewMoment] = useState(null);
  const [imageStatus, setImageStatus] = useState("loading");
  const [retryCount, setRetryCount] = useState(0);

  const openPreview = (moment) => {
    setImageStatus("loading");
    setRetryCount(0);
    setPreviewMoment(moment);
  };

  const closePreview = () => {
    setPreviewMoment(null);
  };

  const previewHref = previewMoment?.image
    ? imageUploadService.getPreview(previewMoment.image).href
    : null;
  const previewPrizes = splitCommaValues(previewMoment?.prize);

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A]">
        <table className="min-w-full text-sm border-collapse">
          <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
            <tr className="border-b border-[#C8A96B]/40">
              <th scope="col" className="text-left px-5 py-3.5 font-semibold w-36">
                Date
              </th>
              <th scope="col" className="text-left px-5 py-3.5 font-semibold">
                Competition &amp; Host
              </th>
              <th scope="col" className="text-left px-5 py-3.5 font-semibold">
                Participants
              </th>
              <th scope="col" className="text-left px-5 py-3.5 font-semibold">
                Result
              </th>
              <th scope="col" className="text-right px-5 py-3.5 font-semibold">
                Photo &amp; Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
            {proud.map((item, rowIdx) => {
              const rowKey = item.$id || `${item.date}-${rowIdx}`;
              const participants = splitCommaValues(item.participants);
              const prizes = splitCommaValues(item.prize);
              const isConfirming = confirmDeleteId === item.$id;
              const isDeleting = deletingId === item.$id;

              return (
                <tr
                  key={rowKey}
                  className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/60 dark:hover:bg-[#0B1C2B]/60 transition-colors"
                >
                  <td className="px-5 py-4 align-top whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 text-xs font-nav font-medium text-[#687887] dark:text-[#CBD5E1]">
                      <CalendarDaysIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                      {formatDate(item.date)}
                    </span>
                  </td>

                  <td className="px-5 py-4 align-top max-w-sm space-y-1">
                    <div className="font-serif text-base font-bold text-[#10243A] dark:text-white leading-snug">
                      {item.eventName}
                    </div>
                    <div className="text-xs text-[#687887] dark:text-[#94A3B8]">
                      {item.hostSchool}
                    </div>
                  </td>

                  <td className="px-5 py-4 align-top">
                    <ul className="space-y-1 text-xs sm:text-sm">
                      {participants.map((name, idx) => (
                        <li
                          key={`${rowKey}-p-${idx}`}
                          className="flex items-start gap-2"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
                          <span>{name}</span>
                        </li>
                      ))}
                    </ul>
                  </td>

                  <td className="px-5 py-4 align-top">
                    <div className="flex flex-col items-start gap-1.5">
                      {prizes.map((p, idx) => (
                        <span
                          key={`${rowKey}-r-${idx}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/60 text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]"
                        >
                          <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B] shrink-0" />
                          <span>{p}</span>
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                    <div className="inline-flex flex-wrap items-center justify-end gap-2">
                      {item.image && (
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => openPreview(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B] transition-colors cursor-pointer"
                        >
                          <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                          <span>Photo</span>
                        </button>
                      )}

                      {handleDelete &&
                        (isConfirming ? (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDelete(item)}
                              className="px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                            >
                              {isDeleting ? "Deleting..." : "Confirm"}
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={onCancelDelete}
                              className="px-2.5 py-1.5 rounded-[7px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] font-nav text-xs font-semibold cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={isDeleting}
                            aria-label={`Delete ${item.eventName}`}
                            onClick={() =>
                              onRequestDelete
                                ? onRequestDelete(item.$id)
                                : handleDelete(item)
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                            <span>Delete</span>
                          </button>
                        ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {proud.map((item, rowIdx) => {
          const rowKey = item.$id || `${item.date}-${rowIdx}`;
          const participants = splitCommaValues(item.participants);
          const prizes = splitCommaValues(item.prize);
          const isConfirming = confirmDeleteId === item.$id;
          const isDeleting = deletingId === item.$id;

          return (
            <article
              key={rowKey}
              className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-nav font-semibold text-[#C8A96B]">
                  <CalendarDaysIcon className="w-3.5 h-3.5" />
                  {formatDate(item.date)}
                </span>
                {item.image && (
                  <button
                    type="button"
                    onClick={() => openPreview(item)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B] font-nav text-[11px] font-semibold cursor-pointer"
                  >
                    <PhotoIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>Photo</span>
                  </button>
                )}
              </div>

              <div>
                <h3 className="font-serif text-lg font-bold text-[#10243A] dark:text-white leading-snug">
                  {item.eventName}
                </h3>
                <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-0.5">
                  {item.hostSchool}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {prizes.map((p, idx) => (
                  <span
                    key={`${rowKey}-mr-${idx}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#10243A] border border-[#C8A96B]/60 text-xs font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]"
                  >
                    <TrophyIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                    <span>{p}</span>
                  </span>
                ))}
              </div>

              {participants.length > 0 && (
                <ul className="space-y-1 text-xs text-[#263445] dark:text-[#CBD5E1] pt-2 border-t border-[#E5E0D5] dark:border-[#1E354D]">
                  {participants.map((name, idx) => (
                    <li
                      key={`${rowKey}-mp-${idx}`}
                      className="flex items-start gap-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              )}

              {handleDelete && (
                <div className="pt-2.5 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-end gap-2">
                  {isConfirming ? (
                    <>
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => handleDelete(item)}
                        className="flex-1 px-3 py-1.5 rounded-[7px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold cursor-pointer"
                      >
                        {isDeleting ? "Deleting..." : "Confirm Delete"}
                      </button>
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={onCancelDelete}
                        className="px-3 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] font-nav text-xs font-semibold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() =>
                        onRequestDelete
                          ? onRequestDelete(item.$id)
                          : handleDelete(item)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 font-nav text-xs font-semibold cursor-pointer"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Photo Preview Lightbox (Portaled via Headless UI Dialog) */}
      <Transition appear show={Boolean(previewMoment)} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closePreview}>
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-[#0B1C2B]/80 backdrop-blur-sm" />
          </TransitionChild>

          <div className="fixed inset-0 overflow-y-auto p-4 sm:p-6 flex items-center justify-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="max-w-2xl w-full rounded-[14px] bg-white dark:bg-[#10243A] border border-[#C8A96B]/50 shadow-2xl overflow-hidden">
                <div className="px-5 py-4 bg-[#10243A] dark:bg-[#0B1C2B] border-b border-white/10 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                      {formatDate(previewMoment?.date)}
                    </span>
                    <DialogTitle className="font-serif text-base sm:text-lg font-bold text-white truncate">
                      {previewMoment?.eventName}
                    </DialogTitle>
                  </div>
                  <button
                    type="button"
                    aria-label="Close photo preview"
                    onClick={closePreview}
                    className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                  >
                    <XMarkIcon className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-5 bg-[#F7F4EC] dark:bg-[#0B1C2B] space-y-4">
                  <div className="relative w-full h-[50vh] min-h-[260px] max-h-[440px] rounded-[10px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] overflow-hidden flex items-center justify-center">
                    {imageStatus === "loading" && previewHref && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6">
                        <SkeletonBlock className="w-full h-full rounded-[8px]" />
                        <span className="absolute px-3.5 py-1.5 rounded-full bg-[#10243A]/85 text-[#C8A96B] border border-[#C8A96B]/40 font-nav text-xs font-semibold">
                          Loading photo...
                        </span>
                      </div>
                    )}

                    {(!previewHref || imageStatus === "error") ? (
                      <div className="p-6 text-center space-y-3 max-w-sm">
                        <div className="mx-auto w-12 h-12 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-center text-[#C8A96B]">
                          <PhotoIcon className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <p className="font-serif text-base font-bold text-[#10243A] dark:text-white">
                            Photo Unavailable
                          </p>
                          <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
                            The image could not be loaded in preview. It may
                            still be reachable directly or may have been removed
                            from storage.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              setImageStatus("loading");
                              setRetryCount((c) => c + 1);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold cursor-pointer"
                          >
                            <ArrowPathIcon className="w-3.5 h-3.5" />
                            <span>Retry</span>
                          </button>
                          {previewHref && (
                            <a
                              href={previewHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#CBD5E1] hover:border-[#C8A96B] font-nav text-xs font-semibold"
                            >
                              <span>Open Direct</span>
                              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
                            </a>
                          )}
                        </div>
                      </div>
                    ) : (
                      <Image
                        key={`${previewMoment?.$id}-${retryCount}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        src={previewHref}
                        alt={previewMoment?.eventName || "Proud moment"}
                        onLoad={() => setImageStatus("loaded")}
                        onError={() => setImageStatus("error")}
                        className={`object-contain p-2 transition-opacity duration-200 ${
                          imageStatus === "loaded" ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-1">
                    <p className="text-xs text-[#687887] dark:text-[#94A3B8]">
                      {previewMoment?.hostSchool}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {previewPrizes.map((p, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-[#10243A] border border-[#C8A96B]/60 font-nav text-[11px] font-semibold text-[#10243A] dark:text-[#C8A96B]"
                        >
                          <TrophyIcon className="w-3 h-3 text-[#C8A96B]" />
                          <span>{p}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
};

export default ProudMomentCard;
