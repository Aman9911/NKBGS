import React from "react";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import { IoArrowForward } from "react-icons/io5";

const AdmissionCTA = () => {
  return (
    <div className="relative rounded-[14px] bg-[#10243A] border border-[#C8A96B]/45 px-6 py-12 sm:px-12 sm:py-16 text-center overflow-hidden shadow-[0_14px_40px_rgba(11,28,43,0.18)]">
      {/* Subtle architectural corner rules */}
      <div className="pointer-events-none absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#C8A96B]/50" />
      <div className="pointer-events-none absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#C8A96B]/50" />

      <div className="max-w-2xl mx-auto space-y-5">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] w-8 bg-[#C8A96B]" />
          <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
            Admissions Open
          </span>
          <span className="h-[1px] w-8 bg-[#C8A96B]" />
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-white leading-tight">
          Begin Your Child&apos;s Journey of Excellence
        </h2>

        <p className="text-sm sm:text-base text-[#E5E0D5]/90 leading-relaxed">
          We invite prospective families to connect with our admissions team,
          schedule a campus tour, and discover how N.K. Bagrodia Global School
          shapes tomorrow&apos;s leaders.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <LuxuryButton href="/admissionEnquiry" variant="primary">
            Submit Admission Enquiry
            <IoArrowForward className="w-4 h-4" />
          </LuxuryButton>
          <LuxuryButton href="/admissionProcess" variant="secondaryDark">
            View Admission Process
          </LuxuryButton>
        </div>
      </div>
    </div>
  );
};

export default AdmissionCTA;
