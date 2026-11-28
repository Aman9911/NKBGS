"use client";
import React, { useState } from "react";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import VisionCard from "@/app/components/card/VisionCard";
import LuxuryButton from "@/app/components/ui/LuxuryButton";

const VISION_SECTIONS = [
  {
    name: "Our Vision",
    eyebrow: "Institutional Vision",
    heading: "Our Vision",
    content: [
      "The aim of any good school should be to provide the best possible education to its students. Our primary aim is to develop in students the qualities of integrity, honesty, trust, tolerance, and compassion, to foster a scientific temper within the bonds of humanism, and to help each student become a meaningful part of their environment.",
      "The objective of the school is to assist students in unfolding their latent talents and growing to the highest possible level in as many fields as possible. In addition to facilitating physical, mental, spiritual, aesthetic, and ethical growth, we strive to instill self-worth, communication skills, leadership qualities, problem-solving, and independent thought.",
      "Although high academic achievement is undoubtedly our endeavour, our ultimate goal is the development of the child's total personality—self-discipline, self-reliance, alertness, teamwork, concern for others, and harmony with nature—supported by a strong partnership between home and school.",
    ],
    pic: "/images/heroBanner/building.png",
    pillars: [
      "Integrity & Compassion",
      "Scientific Temper",
      "Holistic Personality",
      "Home-School Partnership",
    ],
  },
  {
    name: "Our Mission",
    eyebrow: "Purpose & Commitment",
    heading: "Our Mission",
    content: [
      "We see our students and faculty strong and assured in their purpose, having a voice of influence and knowing they can make a difference. We envision a school recognized widely for its culture, values, student ownership, and future-oriented approach.",
      "The mission of the N.K. Bagrodia Global School System is to serve our community by providing each student with educational opportunities designed to ensure success as an involved and responsible citizen. We are committed to maintaining a safe, positive environment that addresses individual differences, engages parents, and makes wise use of community resources.",
    ],
    pic: "/images/life/innovation.jpeg",
    pillars: [
      "Student Ownership",
      "Individual Excellence",
      "Creative Pedagogy",
      "Community Impact",
    ],
  },
  {
    name: "Our Motto",
    eyebrow: "Guiding Ethos",
    heading: "Our Motto",
    content: [
      "Focuses on Experiential Learning and nurtures young minds to believe in themselves and to march with grace to own their future.",
    ],
    pic: "/logo.png",
    isCrest: true,
    pillars: [
      "Experiential Learning",
      "Self-Belief",
      "Grace & Leadership",
    ],
  },
  {
    name: "Message",
    eyebrow: "Founding Legacy",
    heading: "Founder's Message",
    content: [
      "The Founder Chairman of N.K. Bagrodia Group of Schools was a great visionary with keen foresight and clear objective. He was a man of strong determination, willpower, and burning ambition whose dynamic management and devotion built him into a philanthropist par excellence.",
      "With an urge to serve mankind he started schools and vocational institutes in Delhi and at his native place Mukundgarh, Rajasthan, catering to all sections of society. His dream was to make this institute an ideal progressive school that nurtures mind, body, and soul while producing responsible citizens serving the nation with patriotism.",
    ],
    pic: "/management/Founder.png",
    writer: "Late Sh. Nand Kishore Bagrodia",
    isPortrait: true,
    moreData: [
      {
        eyebrow: "Trust Leadership",
        heading: "Trustee's Message",
        content: [
          "Shri K.K. Dhanuka ji—a great thinker, pragmatist, and visionary—was a driving force behind the timeless values and rich principles bestowed upon the institution. 'Simple living and high thinking' personified his zeal and humility for mankind, helping revolutionize quality education across Delhi and Rajasthan.",
        ],
        pic: "/management/Trustee.png",
        writer: "Shri K.K. Dhanuka ji",
        isPortrait: true,
      },
      {
        eyebrow: "Trust Leadership",
        heading: "Trustee's Message",
        content: [
          "Carrying forward the founding vision of Late Shri N.K. Bagrodia, our trust remains steadfast in providing progressive, accessible education rooted in Indian values and global standards—developing students in mind, body, and character.",
        ],
        pic: "/management/Guptasir.png",
        writer: "Shri Dinesh Gupta ji",
        isPortrait: true,
      },
      {
        eyebrow: "Governance",
        heading: "Chairman's Message",
        content: [
          "A school is where a child's personality is groomed and nurtured. Alongside dedicated faculty, NKBGS provides rich opportunities in sports, debate, cultural activities, and community service so children from every stratum grow organically and contribute positively to society.",
          "I am grateful to our parents, management committee, staff, and students for their unflinching support in advancing the legacy of Late Shri N.K. Bagrodia and setting ever higher benchmarks of excellence.",
        ],
        pic: "/management/chairman1.png",
        writer: "Shri Raghav Bagrodia",
        isPortrait: true,
      },
      {
        eyebrow: "Academic Direction",
        heading: "Director's Message",
        content: [
          "Having served the Bagrodian fraternity for over two decades, I believe that striving to be the best at whatever one endeavours is the most rewarding exercise in life. Our dedicated faculty are the classroom heroes who nurture each student's potential—while parents give roots, teachers shape minds and give wings to soar high.",
          "With strong alumni placements worldwide and an unwavering commitment to values, skills, and academic rigour, we continue building a world-class institution.",
        ],
        pic: "/management/director.jpg",
        writer: "Dr. (Mrs) Rajee N. Kumar",
        isPortrait: true,
      },
      {
        eyebrow: "School Leadership",
        heading: "Principal's Message",
        content: [
          "At N.K. Bagrodia Global School, we guide every learner to imbibe enduring values, future-ready skills, and intellectual curiosity. Together with our dedicated educators and supportive parents, we empower students to excel academically and grow into compassionate, confident global citizens.",
        ],
        pic: "/management/principal.jpeg",
        writer: "Ms. Jaishree Nawani",
        isPortrait: true,
      },
    ],
  },
];

const OurVisionPage = () => {
  const [selectedItem, setSelectedItem] = useState("Our Vision");
  const activeSection = VISION_SECTIONS.find((s) => s.name === selectedItem);

  return (
    <Container>
      <PageHeader
        eyebrow="Institutional Philosophy"
        title="Our Vision, Mission &amp; Leadership"
        subtitle="Guided by the founding ideals of Seth Sagarmal Bagrodia Charitable Trust."
      />

      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Segmented Tab Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-2 bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] p-2 shadow-[0_6px_24px_rgba(16,36,58,0.05)]">
            {VISION_SECTIONS.map((tab) => {
              const isActive = tab.name === selectedItem;
              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => setSelectedItem(tab.name)}
                  className={`py-2.5 px-5 rounded-[8px] font-nav text-sm transition-all duration-[250ms] ${
                    isActive
                      ? "font-semibold bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]"
                      : "font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-[#C8A96B] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                  }`}
                >
                  {tab.name === "Message" ? "Leadership Messages" : tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Editorial Section */}
        {activeSection && (
          <div className="space-y-8">
            <VisionCard
              eyebrow={activeSection.eyebrow}
              heading={activeSection.heading}
              content={activeSection.content}
              pic={activeSection.pic}
              writer={activeSection.writer}
              isPortrait={activeSection.isPortrait}
              isCrest={activeSection.isCrest}
              pillars={activeSection.pillars || []}
            />

            {activeSection.moreData?.map((item, idx) => (
              <VisionCard
                key={`${item.heading}-${idx}`}
                eyebrow={item.eyebrow}
                heading={item.heading}
                content={item.content}
                pic={item.pic}
                writer={item.writer}
                isPortrait={item.isPortrait}
              />
            ))}
          </div>
        )}

        {/* Bottom Navigation Callout */}
        <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Experience NKBGS
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
              Discover Our Faculty &amp; Admissions
            </h2>
            <p className="text-sm text-[#E5E0D5]/80 mt-1">
              Meet our dedicated educators or begin an admission enquiry for your child.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LuxuryButton href="/admissionEnquiry" variant="primary">
              Admission Enquiry
            </LuxuryButton>
            <LuxuryButton href="/nkbgsFamily" variant="secondaryDark">
              Meet NKBGS Family
            </LuxuryButton>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default OurVisionPage;
