"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import admissionService from "@/appwrite/appwriteAdmission";
import pdfUploadService from "@/appwrite/pdfUploadService";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCheckmarkCircleOutline,
  IoDocumentTextOutline,
  IoOpenOutline,
} from "react-icons/io5";

const REQUIRED_DOCUMENTS = [
  "Copy of Birth Certificate",
  "Previous class report card",
  "Transfer certificate from the previous school",
  "Residence proof",
  "Medical fitness certificate",
];

const AdmissionProcessPage = () => {
  const [admission, setAdmission] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    admissionService
      .getAdmission()
      .then((data) => {
        if (active && data?.documents) {
          setAdmission(data.documents.filter((id) => id.tag !== null));
        }
      })
      .catch((error) => {
        console.error("Failed to fetch admission process documents:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleFilePreview = async (id) => {
    if (!id) {
      toast.error("Admission criteria PDF is not uploaded yet.");
      return;
    }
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
        title="Admission Process"
        subtitle="Eligibility guidelines, required documentation, and registration criteria for prospective families."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
        {/* 4-Step Admissions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Step 01 */}
          <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                  01
                </span>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  Admission Window
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mb-3">
                Pre-Primary to Class IX
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-[#263445] dark:text-[#E5E0D5]">
                Admissions in these classes are also advertised in the newspapers;
                however, it is mostly against vacancies arising out of
                withdrawals. Admission closes by July end, and any further
                admission is subject to availability of seats and approval by
                the Directorate of Education.
              </p>
            </div>
          </article>

          {/* Step 02 */}
          <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                  02
                </span>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  Age Criteria
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mb-3">
                Age Eligibility
              </h2>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                    Pre-Primary
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                    4+ Years
                  </p>
                </div>
                <div className="p-3.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]">
                  <p className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                    Class I
                  </p>
                  <p className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                    5+ Years
                  </p>
                </div>
              </div>
              <p className="text-sm leading-[1.75] text-[#687887] dark:text-[#CBD5E1]">
                Age reckoned as on 31st March of the academic session sought.
                From Class I onwards, the previous class report card is a must.
              </p>
            </div>
          </article>

          {/* Step 03 */}
          <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                03
              </span>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                Documentation
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mb-3">
              Registration &amp; Documents
            </h2>
            <p className="text-sm sm:text-base leading-[1.75] text-[#263445] dark:text-[#E5E0D5] mb-4">
              Registration forms can be downloaded or collected from the school
              and submitted duly filled along with the following documents:
            </p>
            <ul className="space-y-2.5">
              {REQUIRED_DOCUMENTS.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-2.5 text-sm text-[#263445] dark:text-[#E5E0D5]"
                >
                  <IoCheckmarkCircleOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Step 04 */}
          <article className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                  04
                </span>
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
                  Evaluation
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#10243A] dark:text-white mb-3">
                Entrance Test &amp; Confirmation
              </h2>
              <p className="text-sm sm:text-base leading-[1.75] text-[#263445] dark:text-[#E5E0D5]">
                Children who have registered will appear for an oral / written
                entrance assessment as laid down for different classes. Admission
                in all classes is subject to availability of seats in that
                particular class.
              </p>
            </div>
          </article>
        </div>

        {/* Important Links & Criteria PDFs */}
        <section className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-4 mb-6 border-b border-[#E5E0D5] dark:border-[#1E354D]">
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                Official Downloads
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                Important Links &amp; Admission Criteria
              </h2>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D]"
                >
                  <div className="flex items-center gap-3.5 flex-1">
                    <SkeletonBlock className="w-11 h-11 rounded-[8px] shrink-0" />
                    <div className="space-y-2 flex-1">
                      <SkeletonBlock className="h-3 w-20" />
                      <SkeletonBlock className="h-4 w-3/4" />
                    </div>
                  </div>
                  <SkeletonBlock className="w-5 h-5 rounded-[4px] shrink-0" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleFilePreview(admission[0]?.pdfData)}
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-all duration-[250ms] text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoDocumentTextOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Pre-School
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-[#10243A] dark:text-white group-hover:text-[#C8A96B] transition-colors">
                      Registration &amp; Admission Criteria 2025-26
                    </p>
                  </div>
                </div>
                <IoOpenOutline className="w-5 h-5 text-[#C8A96B] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => handleFilePreview(admission[1]?.pdfData)}
                className="group flex items-center justify-between gap-4 p-4 sm:p-5 rounded-[10px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] transition-all duration-[250ms] text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoDocumentTextOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Class I – XI
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-[#10243A] dark:text-white group-hover:text-[#C8A96B] transition-colors">
                      Registration &amp; Admission Criteria 2025-26
                    </p>
                  </div>
                </div>
                <IoOpenOutline className="w-5 h-5 text-[#C8A96B] shrink-0" />
              </button>
            </div>
          )}
        </section>

        {/* Bottom Admissions CTA */}
        <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Begin Your Application
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
              Ready to Apply to NKBGS?
            </h2>
            <p className="text-sm text-[#E5E0D5]/80 mt-1">
              Submit an online admission enquiry or view Pre-School registration forms.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LuxuryButton href="/admissionEnquiry" variant="primary">
              Admission Enquiry
              <IoArrowForward className="w-4 h-4" />
            </LuxuryButton>
            <LuxuryButton href="/preSchoolAdmission" variant="secondaryDark">
              Pre-School Admission
            </LuxuryButton>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AdmissionProcessPage;
