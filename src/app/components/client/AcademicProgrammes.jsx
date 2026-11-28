import Image from "next/image";
import Link from "next/link";
import React from "react";
import SectionHeader from "@/app/components/ui/SectionHeader";
import { IoArrowForward } from "react-icons/io5";

const PROGRAMMES = [
  {
    stage: "Grades I – V",
    title: "Primary Wing",
    description:
      "Building foundational literacy, numeracy, curiosity, and joyful experiential discovery.",
    image: "/images/life/art.jpg",
    href: "/primary",
  },
  {
    stage: "Grades VI – VIII",
    title: "Middle School",
    description:
      "Developing analytical reasoning, scientific inquiry, communication, and collaborative skills.",
    image: "/images/life/mathematics.jpg",
    href: "/middle",
  },
  {
    stage: "Grades IX – X",
    title: "Secondary Wing",
    description:
      "Rigorous CBSE preparation paired with critical thinking, STEM labs, and leadership.",
    image: "/images/life/physics.jpeg",
    href: "/secondary",
  },
  {
    stage: "Grades XI – XII",
    title: "Senior Secondary",
    description:
      "Specialized academic streams, career mentorship, and university-ready scholarship.",
    image: "/images/life/computing.jpeg",
    href: "/seniorSecondary",
  },
];

const AcademicProgrammes = () => {
  return (
    <div className="w-full">
      <SectionHeader
        eyebrow="Academic Excellence"
        title="Academic Programmes"
        subtitle="A structured, progressive CBSE curriculum designed to cultivate intellectual depth at every stage of growth."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROGRAMMES.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            data-aos="fade-up"
            className="group flex flex-col bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] overflow-hidden shadow-[0_6px_24px_rgba(16,36,58,0.06)] hover:border-[#C8A96B] transition-all duration-[250ms] hover:-translate-y-1"
          >
            <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#10243A]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-[50%_26%] transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10243A]/70 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-[6px] bg-[#10243A]/90 border border-[#C8A96B]/60 font-nav text-[11px] font-semibold uppercase tracking-wider text-[#C8A96B]">
                {item.stage}
              </span>
            </div>

            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#10243A] dark:text-white group-hover:text-[#C8A96B] transition-colors">
                  {item.title}
                </h3>
                <div className="w-8 h-[2px] bg-[#C8A96B] my-2.5" />
                <p className="text-sm text-[#687887] dark:text-[#CBD5E1] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] flex items-center justify-between font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B]">
                <span>Explore Curriculum</span>
                <IoArrowForward className="w-4 h-4 text-[#C8A96B] transition-transform duration-[250ms] group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AcademicProgrammes;
