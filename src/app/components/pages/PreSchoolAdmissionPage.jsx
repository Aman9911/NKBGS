"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import admissionService from "@/appwrite/appwriteAdmission";
import pdfUploadService from "@/appwrite/pdfUploadService";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCheckmarkCircleOutline,
  IoDocumentTextOutline,
  IoLocationOutline,
  IoOpenOutline,
  IoTimeOutline,
} from "react-icons/io5";

const PRE_SCHOOL_HIGHLIGHTS = [
  "Joyful, play-way & experiential learning",
  "Safe, nurturing & CCTV-monitored classrooms",
  "Dedicated early-childhood educators",
];

const PreSchoolAdmissionPage = () => {
  const [admission, setAdmission] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    admissionService
      .getAdmission()
      .then((data) => {
        if (data?.documents) {
          setAdmission(data.documents.filter((id) => id.tag === null));
        }
      })
      .catch((error) => {
        console.error("Fail to get Admission:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleFilePreview = async (id) => {
    try {
      const fileDownload = await pdfUploadService.getFileDownload(id);
      const blob = await fetch(fileDownload.href).then((res) => res.blob());
      const url = URL.createObjectURL(blob);
      if (url) {
        window.open(url);
      }
    } catch (error) {
      console.error("Error opening admission PDF:", error);
      toast.error("Unable to open document. Please try again.");
    }
  };

  return (
    <Container>
      <PageHeader
        eyebrow="Admissions"
        title="Pre-School Admission"
        subtitle="Registration guidelines, distance criteria, official circulars, and online application portal."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Official Circulars, Online Portal & Reception Info */}
          <div className="lg:col-span-7 space-y-6">
            {/* Circulars & Policies Card */}
            <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-[#E5E0D5] dark:border-[#1E354D]">
                <div>
                  <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                    Official Circulars
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                    Admission Notices &amp; Criteria
                  </h2>
                </div>
                {loading ? (
                  <SkeletonBlock className="h-4 w-24" />
                ) : (
                  <span className="font-nav text-xs font-semibold text-[#687887] dark:text-[#8A96A3]">
                    {admission.length} Documents
                  </span>
                )}
              </div>

              {loading ? (
                <div className="space-y-3" role="status" aria-label="Loading admission documents">
                  {[1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]"
                    >
                      <div className="flex items-center gap-3.5 flex-1">
                        <SkeletonBlock className="w-10 h-10 shrink-0" />
                        <div className="space-y-2 flex-1">
                          <SkeletonBlock className="h-4 w-3/4" />
                          <SkeletonBlock className="h-3 w-1/3" />
                        </div>
                      </div>
                      <SkeletonBlock className="h-4 w-12 shrink-0" />
                    </div>
                  ))}
                </div>
              ) : admission.length === 0 ? (
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1] py-4">
                  Admission notices and criteria circulars will appear here once published.
                </p>
              ) : (
                <div className="space-y-3">
                  {admission.map((item) => (
                    <button
                      key={item.$id}
                      type="button"
                      onClick={() => handleFilePreview(item.pdfData)}
                      className="group w-full flex items-center justify-between gap-4 p-4 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-all duration-[250ms] text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="w-10 h-10 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                          <IoDocumentTextOutline className="w-5 h-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-semibold text-[#10243A] dark:text-white group-hover:text-[#C8A96B] truncate transition-colors">
                            {item.name?.replace(/\.pdf$/i, "")}
                          </p>
                          <span className="font-nav text-[11px] font-medium text-[#687887] dark:text-[#8A96A3]">
                            PDF Circular • Click to view
                          </span>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-nav text-xs font-semibold text-[#C8A96B] shrink-0">
                        View
                        <IoOpenOutline className="w-4 h-4" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Online Registration Portal Callout */}
            <section className="rounded-[12px] bg-[#10243A] text-white border border-[#C8A96B]/45 shadow-[0_10px_30px_rgba(11,28,43,0.14)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Online Application
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
                  Online Registration Form — Pre-School
                </h3>
                <p className="text-sm text-[#E5E0D5]/80 mt-1">
                  Complete and submit the Pre-School registration form online via our official Entab portal.
                </p>
              </div>
              <LuxuryButton
                href="https://nkbglobal.entab.info"
                target="_blank"
                variant="primary"
                className="shrink-0"
              >
                Open Portal
                <IoOpenOutline className="w-4 h-4" />
              </LuxuryButton>
            </section>

            {/* Offline Registration & Reception Timings */}
            <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-6 sm:p-7 space-y-3">
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#10243A] dark:text-white">
                Offline Registration at School Reception
              </h3>
              <div className="w-10 h-[2px] bg-[#C8A96B]" />
              <div className="pt-1 space-y-2.5 text-sm text-[#263445] dark:text-[#E5E0D5]">
                <p className="flex items-start gap-2.5">
                  <IoLocationOutline className="w-4 h-4 text-[#C8A96B] shrink-0 mt-0.5" />
                  <span>
                    Offline registration forms are also available at the School Reception, Sector-17, Phase-II, Dwarka.
                  </span>
                </p>
                <p className="flex items-center gap-2.5 font-nav font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  <IoTimeOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                  <span>Timings: 9:00 AM – 2:00 PM on all working days</span>
                </p>
              </div>
            </section>
          </div>

          {/* Right: Authentic Early Years Photography & Summary Card */}
          <aside className="lg:col-span-5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 space-y-6">
            <div className="p-2.5 rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]">
              <div className="relative aspect-square w-full overflow-hidden rounded-[8px] bg-[#10243A]">
                <Image
                  src="/images/life/art.jpg"
                  alt="Pre-School Creative Learning at NKBGS"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_24%]"
                />
              </div>
              <div className="mt-2.5 px-1 flex items-center justify-between">
                <span className="font-nav text-xs font-semibold text-[#10243A] dark:text-[#C8A96B]">
                  Early Years Foundation
                </span>
                <span className="font-nav text-xs text-[#687887] dark:text-[#8A96A3]">
                  Nursery &amp; KG
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white">
                Why Begin at NKBGS?
              </h3>
              <ul className="space-y-2.5">
                {PRE_SCHOOL_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-center gap-2.5 text-sm text-[#263445] dark:text-[#E5E0D5]"
                  >
                    <IoCheckmarkCircleOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] flex flex-col gap-2.5">
              <LuxuryButton href="/admissionEnquiry" variant="primary" className="w-full">
                Submit Admission Enquiry
                <IoArrowForward className="w-4 h-4" />
              </LuxuryButton>
              <LuxuryButton href="/admissionProcess" variant="secondary" className="w-full">
                View Full Admission Process
              </LuxuryButton>
            </div>
          </aside>
        </div>
      </div>
    </Container>
  );
};

export default PreSchoolAdmissionPage;
