"use client";
import cbseResultClassXService from "@/appwrite/appwriteCbseResultClassX";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

const ResultTable = ({ result = [], path, grade = "X", onDeleted }) => {
  const [toppersByResult, setToppersByResult] = useState({});
  const [loadingToppers, setLoadingToppers] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const fetchToppers = useCallback(async () => {
    if (!result || result.length === 0) {
      setToppersByResult({});
      return;
    }

    setLoadingToppers(true);
    try {
      const entries = await Promise.all(
        result.map(async (item) => {
          const topperIds = Array.isArray(item.topper) ? item.topper : [];
          if (topperIds.length === 0) {
            return [item.$id, []];
          }
          const resolved = await Promise.all(
            topperIds.map(async (id) => {
              try {
                const res = await cbseResultClassXService.getTopperById(id);
                return res?.name || null;
              } catch {
                return null;
              }
            })
          );
          return [item.$id, resolved.filter(Boolean)];
        })
      );
      setToppersByResult(Object.fromEntries(entries));
    } finally {
      setLoadingToppers(false);
    }
  }, [result]);

  useEffect(() => {
    fetchToppers();
  }, [fetchToppers]);

  const deleteIds = async (ids = [], deleteFn) => {
    if (!Array.isArray(ids) || ids.length === 0) return;
    await Promise.all(ids.map((id) => deleteFn(id)));
  };

  const handleDelete = async (resultId) => {
    setDeletingId(resultId);
    try {
      const doc =
        grade === "XII"
          ? await cbseResultClassXService.getCbseResultClassXIIById(resultId)
          : await cbseResultClassXService.getCbseResultClassXById(resultId);

      if (doc) {
        await Promise.all([
          deleteIds(
            doc.topper,
            cbseResultClassXService.deleteTopper.bind(cbseResultClassXService)
          ),
          deleteIds(
            doc.achiever,
            cbseResultClassXService.deleteAchiever.bind(cbseResultClassXService)
          ),
          deleteIds(
            doc.ninety,
            cbseResultClassXService.deleteNinety.bind(cbseResultClassXService)
          ),
          deleteIds(
            doc.subjectWise,
            cbseResultClassXService.deleteSubjectWise.bind(
              cbseResultClassXService
            )
          ),
        ]);
      }

      const deleted =
        grade === "XII"
          ? await cbseResultClassXService.deleteCbseResultClassXII(resultId)
          : await cbseResultClassXService.deleteCbseResultClassX(resultId);

      if (deleted) {
        toast.success("Result deleted successfully", {
          position: "top-right",
        });
        setConfirmDeleteId(null);
        if (onDeleted) {
          onDeleted(resultId);
        }
      } else {
        toast.error("Failed to delete result", { position: "top-right" });
      }
    } catch (error) {
      console.error("Failed to delete CBSE result:", error);
      toast.error("Failed to delete result", { position: "top-right" });
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A] shadow-[0_4px_16px_rgba(16,36,58,0.04)]">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
          <tr>
            <th
              scope="col"
              className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
            >
              Session
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
            >
              Heading
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-left font-semibold border-b border-[#C8A96B]/40"
            >
              Toppers
            </th>
            <th
              scope="col"
              className="px-5 py-3.5 text-right font-semibold border-b border-[#C8A96B]/40"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
          {result?.map((item) => {
            const topperNames = toppersByResult[item.$id];
            const isConfirming = confirmDeleteId === item.$id;
            const isDeleting = deletingId === item.$id;

            const topperCount = item.topper?.length || 0;
            const achieverCount = item.achiever?.length || 0;
            const ninetyCount = item.ninety?.length || 0;
            const subjectCount = item.subjectWise?.length || 0;

            return (
              <tr
                key={item.$id}
                className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/55 dark:hover:bg-[#0B1C2B]/55 transition-colors"
              >
                <td className="px-5 py-4 text-left whitespace-nowrap align-top">
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B]/50 font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                    {item.session || "—"}
                  </span>
                </td>

                <td className="px-5 py-4 text-left align-top">
                  <p className="font-semibold text-[#10243A] dark:text-white">
                    {item.heading || `Class ${grade} CBSE Result`}
                  </p>
                  <p className="text-xs text-[#687887] dark:text-[#94A3B8] mt-1">
                    {topperCount} Toppers · {achieverCount} Achievers ·{" "}
                    {ninetyCount} (90%+) · {subjectCount} Subject-wise
                  </p>
                </td>

                <td className="px-5 py-4 text-left align-top">
                  {topperNames === undefined && loadingToppers ? (
                    <span className="text-xs text-[#8A96A3]">Loading...</span>
                  ) : topperNames && topperNames.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {topperNames.map((name, idx) => (
                        <span
                          key={`${item.$id}-topper-${idx}`}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-[6px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-xs font-medium text-[#10243A] dark:text-[#E5E0D5]"
                        >
                          {name}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-[#8A96A3]">
                      No toppers added
                    </span>
                  )}
                </td>

                <td className="px-5 py-4 text-right whitespace-nowrap align-top">
                  <div className="inline-flex items-center justify-end gap-2">
                    <Link
                      href={`${path}${item.$id}`}
                      aria-label={`Edit ${item.heading || item.session}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#C8A96B] text-[#10243A] dark:text-[#C8A96B] hover:bg-[#10243A] hover:text-white dark:hover:bg-[#C8A96B] dark:hover:text-[#10243A] font-nav text-xs font-semibold transition-colors"
                    >
                      <PencilSquareIcon className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Link>

                    {isConfirming ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => handleDelete(item.$id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-rose-600 hover:bg-rose-700 text-white font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                        >
                          {isDeleting ? "Deleting..." : "Confirm"}
                        </button>
                        <button
                          type="button"
                          disabled={isDeleting}
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white font-nav text-xs font-semibold transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => setConfirmDeleteId(item.$id)}
                        aria-label={`Delete ${item.heading || item.session}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[8px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        <TrashIcon className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ResultTable;
