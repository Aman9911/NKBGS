import Link from "next/link";
import React from "react";
import SectionHeader from "@/app/components/ui/SectionHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";

const STATS = [
  {
    value: "100%",
    label: "CBSE Board Success",
    detail: "Consistent distinction & merit holders in Class X & XII",
  },
  {
    value: "25+",
    label: "Years of Educational Legacy",
    detail: "Managed by Seth Sagarmal Bagrodia Charitable Trust",
  },
  {
    value: "30+",
    label: "Clubs, Sports & Enrichments",
    detail: "Holistic co-curricular, ATL robotics, and arts programmes",
  },
  {
    value: "Global",
    label: "International Exposure",
    detail: "Cross-cultural visits, MUNs, and global pedagogy",
  },
];

const AchievementsStats = () => {
  return (
    <div className="w-full">
      <SectionHeader
        eyebrow="Distinction & Merit"
        title="Student Achievements & Milestones"
        subtitle="A proud tradition of academic excellence, national accolades, and all-round student development."
        dark
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            data-aos="fade-up"
            className="bg-[#0B1C2B]/80 border border-[#C8A96B]/30 rounded-[12px] p-6 sm:p-7 text-center flex flex-col justify-between"
          >
            <div>
              <p className="font-serif text-4xl sm:text-5xl font-bold text-[#C8A96B] tracking-tight">
                {stat.value}
              </p>
              <div className="w-10 h-[2px] bg-[#C8A96B]/60 mx-auto my-3.5" />
              <h3 className="font-serif text-lg font-semibold text-white">
                {stat.label}
              </h3>
              <p className="mt-2 text-sm text-[#E5E0D5]/80 leading-relaxed">
                {stat.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <LuxuryButton href="/cbseResult-XII" variant="primary">
          Class XII CBSE Results
        </LuxuryButton>
        <LuxuryButton href="/cbseResult-X" variant="secondaryDark">
          Class X CBSE Results
        </LuxuryButton>
        <LuxuryButton href="/proudMoments" variant="secondaryDark">
          Proud Moments
        </LuxuryButton>
      </div>
    </div>
  );
};

export default AchievementsStats;
