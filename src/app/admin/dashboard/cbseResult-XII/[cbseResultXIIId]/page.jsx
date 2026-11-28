"use client";
import CbseResultFormXII from "@/app/components/CbseResultFormXII";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import cbseResultClassXService from "@/appwrite/appwriteCbseResultClassX";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const CbseResultXIIId = ({ params }) => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const id = params.cbseResultXIIId;

  useEffect(() => {
    let active = true;
    cbseResultClassXService
      .getCbseResultClassXIIById(id)
      .then((data) => {
        if (active && data) {
          setResult(data);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
        <div>
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
            CBSE Results Management
          </span>
          <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
            {result?.session
              ? `Edit Class XII Result (${result.session})`
              : "Edit Class XII CBSE Result"}
          </h2>
        </div>

        <Link
          href="/admin/dashboard/cbseResult-XII"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white hover:border-[#C8A96B] font-nav text-xs font-semibold transition-colors shrink-0"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          <span>Back to Results</span>
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          <SkeletonBlock className="h-32 w-full rounded-[10px]" />
          <SkeletonBlock className="h-28 w-full rounded-[10px]" />
          <SkeletonBlock className="h-28 w-full rounded-[10px]" />
        </div>
      ) : result ? (
        <CbseResultFormXII cbse={result} />
      ) : (
        <p className="text-sm text-[#687887] dark:text-[#94A3B8]">
          Unable to load the selected Class XII result record.
        </p>
      )}
    </section>
  );
};

export default CbseResultXIIId;
