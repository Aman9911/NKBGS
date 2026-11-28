"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import specialEducationService from "@/appwrite/appwriteSpecial Education";
import { HeartIcon, UserGroupIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const supportPillars = [
  {
    code: "01",
    title: "Personalized Instruction",
    desc: "Systematically monitored teaching procedures tailored to individual learning differences.",
  },
  {
    code: "02",
    title: "Adapted Resources & Settings",
    desc: "Specialized materials, accessible environments, and targeted intervention measures.",
  },
  {
    code: "03",
    title: "CBSE Inclusion Scheme",
    desc: "Gradual, carefully guided exposure to the mainstream classroom environment.",
  },
  {
    code: "04",
    title: "Self-Sufficiency & Confidence",
    desc: "Empowering learners to build a strong self-concept and achievement motivation.",
  },
];

const areasAddressed = [
  "Learning differences",
  "Communication challenges",
  "Emotional & behavioral support",
  "Physical disabilities",
];

const collaborativeTeam = [
  "Special Educator",
  "Parents",
  "Teachers",
  "School Counselor",
];

const SpecialEducationPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    specialEducationService
      .getSpecialEducation()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Special Education:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const pillarGrid = (
    <div className="space-y-4">
      <p>
        The special educator prepares individualized educational programmes
        along with a team of parents, teachers and the counselor for every child
        observing closely strengths and weaknesses of each child.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        {supportPillars.map((item) => (
          <div
            key={item.code}
            className="rounded-[10px] bg-[#F7F4EC]/75 dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-4 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-nav text-xs font-bold text-[#C8A96B]">
                {item.code}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8A96B]" />
            </div>
            <h3 className="font-serif text-base font-bold text-[#10243A] dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const aside = (
    <div className="space-y-4">
      <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
        <div className="flex items-center gap-2 text-[#C8A96B]">
          <UserGroupIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            IEP Care Team
          </span>
        </div>
        <h3 className="font-serif text-xl font-bold text-white leading-snug">
          Collaborative Child Support
        </h3>
        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          Individualized Educational Programmes (IEPs) are crafted jointly around
          every student’s strengths and needs:
        </p>
        <div className="grid grid-cols-2 gap-2">
          {collaborativeTeam.map((role) => (
            <span
              key={role}
              className="px-3 py-2 rounded-[8px] bg-white/10 border border-white/15 font-nav text-xs font-semibold text-[#F7F4EC] text-center"
            >
              {role}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-3">
        <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
          <HeartIcon className="w-4 h-4" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Focus Areas
          </span>
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1]">
          {areasAddressed.map((area) => (
            <li key={area} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
              <span>{area}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="Inclusive Learning"
        heading="Special Education"
        subtitle="Individualized Educational Programmes and CBSE-aligned inclusion support empowering every learner."
        sectionEyebrow="Student Support & Inclusion"
        sectionTitle="Individualized Care &amp; Mainstream Integration"
        para1="Special Education is aimed at catering to the special needs of the differently abled children. It helps students with special needs in a way that addresses individual differences in learning. Ideally this process involves uniquely planned and systematically monitored arrangements of teaching procedures, adapted equipment and materials, accessible settings and other such intervention measures designed to help learners with difficulties achieve a higher level of self-sufficiency and success in school and community at large. Common special needs include challenges with learning, communication, emotional and behavioral difficulties, physical disabilities etc."
        para2={pillarGrid}
        para3="Our school follows an inclusion scheme, as per the CBSE guidelines which incorporate Special Education within school settings so as to give children with special needs exposure to the mainstream gradually through carefully planned and monitored endeavors."
        para4="The purpose of Special Education is to empower children with learning difficulties and instill in them a better self-concept and an achievement motivation."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default SpecialEducationPage;
