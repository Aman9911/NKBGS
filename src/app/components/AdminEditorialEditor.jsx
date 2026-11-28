"use client";
import Infra from "@/app/components/Infra";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import imageUploadService from "@/appwrite/imageUploadService";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

const AdminEditorialEditor = ({
  id,
  eyebrow,
  fallbackHeading = "Edit Entry",
  backLabel = "Back",
  backPath,
  itemLabel = "Entry",
  fetchById,
  updateById,
}) => {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const fetchByIdRef = useRef(fetchById);
  fetchByIdRef.current = fetchById;

  useEffect(() => {
    let active = true;
    fetchByIdRef
      .current(id)
      .then((data) => {
        if (!active) return;
        if (data) {
          setItem(data);
        } else {
          setNotFound(true);
        }
      })
      .catch((error) => {
        console.error(`Failed to load ${itemLabel}:`, error);
        if (active) {
          setNotFound(true);
          toast.error(`Unable to load ${itemLabel.toLowerCase()}`, {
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
  }, [id, itemLabel]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      let thumbnailId = item?.thumbnail || null;
      if (data.thumbnail instanceof File) {
        const uploaded = await imageUploadService.uploadFile(data.thumbnail);
        if (!uploaded?.$id) {
          throw new Error("Thumbnail upload failed");
        }
        thumbnailId = uploaded.$id;
      } else if (typeof data.thumbnail === "string" && data.thumbnail) {
        thumbnailId = data.thumbnail;
      }

      await updateById(id, {
        ...data,
        title: data.title.trim(),
        thumbnail: thumbnailId,
      });

      if (
        data.thumbnail instanceof File &&
        item?.thumbnail &&
        item.thumbnail !== thumbnailId
      ) {
        imageUploadService.deleteFile(item.thumbnail).catch(() => {});
      }

      toast.success(`${itemLabel} updated successfully`, {
        position: "top-right",
      });
      router.push(backPath);
    } catch (error) {
      console.error(`Failed to update ${itemLabel}:`, error);
      toast.error(`Failed to update ${itemLabel.toLowerCase()}`, {
        position: "top-right",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div>
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              {eyebrow}
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              {item?.title ? `Edit · ${item.title}` : fallbackHeading}
            </h2>
          </div>

          <Link
            href={backPath}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors self-start sm:self-auto"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>{backLabel}</span>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-5">
            <SkeletonBlock className="h-11 w-full rounded-[8px]" />
            <SkeletonBlock className="h-24 w-full rounded-[12px]" />
            <SkeletonBlock className="h-64 w-full rounded-[10px]" />
          </div>
        ) : notFound ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              This {itemLabel.toLowerCase()} could not be found.
            </p>
            <Link
              href={backPath}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold"
            >
              {backLabel}
            </Link>
          </div>
        ) : (
          <Infra
            infrastructure={item}
            onSubmit={onSubmit}
            isDisabled={isSubmitting}
          />
        )}
      </section>
    </div>
  );
};

export default AdminEditorialEditor;
