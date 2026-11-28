"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import valueEducationService from "@/appwrite/appwriteValueEducation";
import { SparklesIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const coreValues = ["Harmony", "Peace", "Compassion", "Humility"];

const ValueEducationPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    valueEducationService
      .getValueEducation()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Failed to fetch Value Education:", error);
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
          <SparklesIcon className="w-5 h-5" />
          <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
            Weekly Initiative
          </span>
        </div>
        <div>
          <h3 className="font-serif text-xl font-bold text-white">
            The Awakened Citizen Program
          </h3>
          <p className="font-nav text-xs font-semibold text-[#C8A96B] mt-1">
            Classes VI – VIII · With Ramakrishna Mission
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          {coreValues.map((value) => (
            <span
              key={value}
              className="px-3 py-2 rounded-[8px] bg-white/10 border border-white/15 font-nav text-xs font-semibold text-[#F7F4EC] text-center"
            >
              {value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="Character &amp; Ethics"
        heading="Value Education"
        subtitle="An integral part of education at NKBGS nurturing harmony, compassion, and inner strength."
        sectionEyebrow="Ramakrishna Mission Partnership"
        sectionTitle="The Awakened Citizen Program"
        para1="N.K Bagrodia Global School in association with Ramakrishna Mission conducts The Awakened Citizen Program for classes VI-VIII every week during the Value Education period. Teachers from NKBGS, trained for the program conduct the sessions with the objective to spread awareness among the students about the importance of values in society and the need to nurture and uphold them. The interactive sessions conducted by teachers inculcates values such as harmony, peace, compassion and humility among students."
        para2="These classes help students to realize their hidden strength and to discover and manifest the infinite power that lie dormant within each individual."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default ValueEducationPage;
