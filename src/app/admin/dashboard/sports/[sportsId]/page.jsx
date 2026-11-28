"use client";
import SportsForm from "@/app/components/SportsForm";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import sportService from "@/appwrite/appwriteSport";
import imageUploadService from "@/appwrite/imageUploadService";
import pdfUploadService from "@/appwrite/pdfUploadService";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const SportsId = ({ params }) => {
  const id = params.sportsId;
  const [info, setInfo] = useState([]);
  const [sport, setSport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    sportService
      .getSportById(id)
      .then(async (data) => {
        if (!active) return;
        if (!data) {
          setNotFound(true);
          return;
        }
        setSport(data);
        const detailIds = Array.isArray(data.sportDetailLink)
          ? data.sportDetailLink
          : [];
        const sportDetails = await Promise.all(
          detailIds.map((detailId) =>
            sportService.getSportDetailById(detailId).catch(() => null)
          )
        );
        if (active) {
          setInfo(sportDetails.filter(Boolean));
        }
      })
      .catch((error) => {
        console.error("Failed to fetch sport details:", error);
        if (active) {
          setNotFound(true);
          toast.error("Unable to load sport profile", {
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

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      let imageId = sport?.image || null;
      if (data.image instanceof File) {
        const uploaded = await imageUploadService.uploadFile(data.image);
        if (!uploaded?.$id) {
          throw new Error("Cover image upload failed");
        }
        imageId = uploaded.$id;
      } else if (typeof data.image === "string" && data.image) {
        imageId = data.image;
      }

      const sportDetailLink = (
        await Promise.all(
          info.map(async (item) => {
            const uploadedPdf =
              item.details instanceof File
                ? await pdfUploadService.uploadFile(item.details)
                : null;
            const detailsId = uploadedPdf?.$id || item.details;

            if (!item.$id) {
              if (!detailsId) return null;
              const createdDetail = await sportService.createSportDetail({
                date: item.date,
                competitionName: item.competitionName,
                details: detailsId,
              });
              return createdDetail?.$id || null;
            }

            const updatedDetail = await sportService.updateSportDetail(
              item.$id,
              {
                date: item.date,
                competitionName: item.competitionName,
                details: detailsId,
              }
            );
            return updatedDetail?.$id || item.$id;
          })
        )
      ).filter(Boolean);

      await sportService.updateSport(id, {
        sportName: data.sportName,
        image: imageId,
        sportDetailLink,
      });

      if (data.image instanceof File && sport?.image && sport.image !== imageId) {
        imageUploadService.deleteFile(sport.image).catch(() => {});
      }

      toast.success("Sport updated successfully", { position: "top-right" });
      router.push("/admin/dashboard/sports");
    } catch (error) {
      console.error("Failed to update sport:", error);
      toast.error("Failed to update sport", { position: "top-right" });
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
              Athletics &amp; Sports
            </span>
            <h2 className="font-serif text-xl font-bold text-[#10243A] dark:text-white mt-0.5">
              {sport?.sportName ? `Edit · ${sport.sportName}` : "Edit Sport"}
            </h2>
          </div>

          <Link
            href="/admin/dashboard/sports"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors self-start sm:self-auto"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
            <span>Back to Sports</span>
          </Link>
        </div>

        {loading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-5">
                <SkeletonBlock className="h-11 w-full rounded-[8px]" />
                <SkeletonBlock className="h-24 w-full rounded-[12px]" />
              </div>
              <div className="lg:col-span-5">
                <SkeletonBlock className="h-60 w-full rounded-[12px]" />
              </div>
            </div>
            <SkeletonBlock className="h-32 w-full rounded-[12px]" />
          </div>
        ) : notFound ? (
          <div className="rounded-[10px] bg-[#F7F4EC]/70 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center space-y-3">
            <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
              This sport discipline could not be found.
            </p>
            <Link
              href="/admin/dashboard/sports"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#10243A] text-[#C8A96B] font-nav text-xs font-semibold"
            >
              Return to Sports
            </Link>
          </div>
        ) : (
          <SportsForm
            onSubmit={onSubmit}
            info={info}
            setInfo={setInfo}
            sport={sport}
            isDisabled={isSubmitting}
            onCancel={() => router.push("/admin/dashboard/sports")}
          />
        )}
      </section>
    </div>
  );
};

export default SportsId;
