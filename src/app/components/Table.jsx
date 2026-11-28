import { TrashIcon } from "@heroicons/react/24/outline";
import React from "react";

const Table = ({ tHead, tData, handleDelete, tag }) => {
  const isPeopleCardTag = tag === "toppers" || tag === "achievers";
  const isSubjectWiseTag = tag === "subjectWises";

  const renderCells = (data) => {
    if (isPeopleCardTag) {
      const photoLabel =
        typeof data.photo === "string"
          ? data.photo
            ? "Uploaded photo"
            : "—"
          : data.photo?.name || "—";

      return (
        <>
          <td className="px-4 py-3 font-semibold text-[#10243A] dark:text-white">
            {data.name || "—"}
          </td>
          <td className="px-4 py-3">{data.heading1 || "—"}</td>
          <td className="px-4 py-3">{data.heading2 || "—"}</td>
          <td className="px-4 py-3 font-medium">
            {data.percentage ? (
              <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                {data.percentage}
              </span>
            ) : (
              "—"
            )}
          </td>
          <td className="px-4 py-3 text-xs text-[#687887] dark:text-[#94A3B8] max-w-[160px] truncate">
            {photoLabel}
          </td>
        </>
      );
    }

    if (isSubjectWiseTag) {
      return (
        <>
          <td className="px-4 py-3 font-semibold text-[#10243A] dark:text-white">
            {data.subject || "—"}
          </td>
          <td className="px-4 py-3">{data.rollNo || "—"}</td>
          <td className="px-4 py-3">{data.studentName || "—"}</td>
          <td className="px-4 py-3 font-medium">{data.percentage || "—"}</td>
        </>
      );
    }

    return (
      <>
        <td className="px-4 py-3">{data.rollNo || "—"}</td>
        <td className="px-4 py-3 font-semibold text-[#10243A] dark:text-white">
          {data.studentName || "—"}
        </td>
        <td className="px-4 py-3 font-medium">{data.percentage || "—"}</td>
      </>
    );
  };

  return (
    <div className="overflow-x-auto rounded-[10px] border border-[#E5E0D5] dark:border-[#1E354D] bg-white dark:bg-[#10243A]">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-[#10243A] dark:bg-[#0B1C2B] text-[#C8A96B] font-nav text-xs uppercase tracking-wider">
          <tr>
            {tHead?.map((head, index) => (
              <th
                key={index}
                scope="col"
                className={`px-4 py-3 font-semibold border-b border-[#C8A96B]/40 ${
                  index === tHead.length - 1 ? "text-right" : "text-left"
                }`}
              >
                {head}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E0D5] dark:divide-[#1E354D]">
          {tData?.map((data, index) => (
            <tr
              key={data.$id || index}
              className="text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC]/60 dark:hover:bg-[#0B1C2B]/60 transition-colors"
            >
              {renderCells(data)}
              <td className="px-4 py-3 text-right">
                <button
                  type="button"
                  onClick={() => handleDelete(data, tag)}
                  aria-label="Remove entry"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[7px] bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
