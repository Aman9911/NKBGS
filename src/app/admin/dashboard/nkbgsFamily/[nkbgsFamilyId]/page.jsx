"use client";
import AdminNkbgsFamilyForm from "@/app/components/AdminNkbgsFamilyForm";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import nkbgsFamilyService from "@/appwrite/appwriteNkbgsFamily";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const NkbgsFamilyId = ({ params }) => {
  const id = params.nkbgsFamilyId;
  const router = useRouter();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    nkbgsFamilyService
      .getNkbgsFamilyById(id)
      .then((data) => {
        if (!active) return;
        if (data) {
          setMember(data);
        } else {
          setNotFound(true);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch member profile:", error);
        if (active) {
          setNotFound(true);
          toast.error("Unable to load member profile", {
            position: "top-right",
          });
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
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Faculty Directory
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              {member ? `Edit Profile · ${member.name}` : "Edit Faculty Profile"}
            </h2>
          </div>

          <Link
            href="/admin/dashboard/nkbgsFamily"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors self-start sm:self-auto"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>Back to Directory</span>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SkeletonBlock className="h-11 w-full rounded-[8px]" />
                <SkeletonBlock className="h-11 w-full rounded-[8px]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <SkeletonBlock className="h-11 w-full rounded-[8px]" />
                <SkeletonBlock className="h-11 w-full rounded-[8px]" />
              </div>
              <SkeletonBlock className="h-24 w-full rounded-[12px]" />
            </div>
            <div className="lg:col-span-5">
              <SkeletonBlock className="h-72 w-full rounded-[12px]" />
            </div>
          </div>
        ) : notFound ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              This faculty profile could not be found.
            </p>
            <Link
              href="/admin/dashboard/nkbgsFamily"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold"
            >
              Return to Directory
            </Link>
          </div>
        ) : (
          <AdminNkbgsFamilyForm
            initialMember={member}
            onSuccess={() => router.push("/admin/dashboard/nkbgsFamily")}
            onCancel={() => router.push("/admin/dashboard/nkbgsFamily")}
          />
        )}
      </section>
    </div>
  );
};

export default NkbgsFamilyId;
