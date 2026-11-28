"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import atlCornerService from "@/appwrite/appwriteAtlCorner";
import { CpuChipIcon, LightBulbIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const stemDomains = [
  "Coding & Programming",
  "Electronics & Robotics",
  "Mechanical Design",
  "Hands-on Prototyping",
];

const AtlCornerPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    atlCornerService
      .getAtlCorner()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch AtlCorner:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const aside = (
    <div className="space-y-4">
      <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
        <div className="flex items-center gap-2 text-[#C8A96B]">
          <CpuChipIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            STEM Exploration
          </span>
        </div>
        <h3 className="font-serif text-xl font-bold text-white">
          Hands-On Lab Domains
        </h3>
        <div className="grid grid-cols-1 gap-2">
          {stemDomains.map((domain, idx) => (
            <div
              key={domain}
              className="flex items-center gap-2.5 px-3 py-2 rounded-[8px] bg-white/10 border border-white/15 text-xs font-nav font-semibold text-[#F7F4EC]"
            >
              <span className="text-[#C8A96B]">0{idx + 1}</span>
              <span>{domain}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-[#B59454] dark:text-[#C8A96B]">
          <LightBulbIcon className="w-4 h-4" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Beyond Classroom Impact
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#263445] dark:text-[#CBD5E1] leading-relaxed">
          Workshops, STEM competitions, and community outreach initiatives empower
          students to design practical solutions to real-world problems.
        </p>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="STEM &amp; Innovation"
        heading="Atal Tinkering Lab (ATL)"
        subtitle="Fostering curiosity, creative problem-solving, and hands-on STEM experimentation."
        sectionEyebrow="Experiential Learning"
        sectionTitle="Design, Experiment &amp; Innovate"
        para1="The Atal Tinkering Labs at NKBGS serve as a platform for experiential learning, allowing students to translate theoretical knowledge into practical applications. By engaging in projects that interest them, students cultivate a sense of ownership over their learning. This hands-on approach nurtures curiosity and encourages them to experiment with new ideas, promoting an innovative mindset. From coding and electronics to mechanical design, the variety of activities available caters to diverse interests and skill levels, ensuring that every student can find their passion within the STEM fields."
        para2="Moreover, the collaborative nature of the labs fosters teamwork and communication skills. Students often work in groups to brainstorm solutions and tackle challenges, learning to value different perspectives and skills. This collaborative environment not only builds friendships but also simulates real-world work dynamics, preparing students for future careers in various fields. Teachers play a crucial role as facilitators, guiding students while allowing them the freedom to explore and discover on their own."
        para3="The impact of ATL at NKBGS extends beyond the classroom. By hosting workshops, competitions, and community outreach programs, the lab encourages students to share their knowledge and skills with others. This outreach cultivates a spirit of community engagement and social responsibility, empowering students to contribute positively to society. As they innovate and create solutions to local problems, they develop a sense of purpose and confidence in their abilities, paving the way for their future endeavors."
        para4="In summary, the Atal Tinkering Labs at NKBGS not only enhance the educational experience by providing essential skills in STEM but also foster a culture of innovation and collaboration. Through their various initiatives, these labs play a significant role in shaping the next generation of thinkers, creators, and leaders, ensuring that students are well-equipped to navigate an increasingly complex and technology-driven world."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default AtlCornerPage;
