"use client";
import BackgroundWithData from "@/app/components/client/BackgroundWithData";
import Container from "@/app/components/client/Container";
import newsLetterService from "@/appwrite/appwriteNewsLetter";
import { NewspaperIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";

const editionHighlights = [
  "Academic Insights & Teaching Resources",
  "Student Creative Writing & Artwork",
  "Annual Days, Sports & Cultural Festivals",
  "PTA Schedules & Alumni Stories",
];

const ENewsLetterPage = () => {
  const [development, setDevelopment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    newsLetterService
      .getNewsLetter()
      .then((data) => {
        if (active && data?.documents) {
          setDevelopment([...data.documents].reverse());
        }
      })
      .catch((error) => {
        console.error("Fail to get News Letter data : ", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const aside = (
    <div className="rounded-[12px] bg-[#10243A] dark:bg-[#0B1C2B] border border-[#1E354D] p-6 text-white space-y-4">
      <div className="flex items-center gap-2 text-[#C8A96B]">
        <NewspaperIcon className="w-5 h-5" />
        <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em]">
          Inside Every Edition
        </span>
      </div>
      <h3 className="font-serif text-xl font-bold text-white">
        Connecting Our School Community
      </h3>
      <ul className="space-y-2.5 text-xs sm:text-sm text-[#CBD5E1]">
        {editionHighlights.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8A96B] shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Container>
      <BackgroundWithData
        eyebrow="School Publications"
        heading="E-Newsletter"
        subtitle="Celebrating student voices, classroom insights, campus milestones, and community stories."
        sectionEyebrow="Campus Chronicle"
        sectionTitle="Voices, Milestones &amp; Community Highlights"
        para1="The NKBGS School E-Newsletter goes beyond simply sharing news; it creates a bridge that connects every corner of the school community. From welcoming new students and staff to recognizing outstanding student projects, the newsletter is a valuable resource that celebrates every achievement, no matter how big or small. Sections dedicated to academic insights allow teachers to share tips, study resources, and innovative teaching methods, while students contribute through creative writing, artwork, and reflections on school life, making each edition a true reflection of their talents and voices."
        para2="Additionally, the E-Newsletter includes updates on important events such as annual days, sports meets, science fairs, and cultural festivals. Parents are kept informed of upcoming PTA meetings, workshops, and other opportunities to engage with the school. Alumni features also allow former students to share their journeys and inspire current students, building a strong network that extends beyond graduation. Overall, the NKBGS School E-Newsletter is an essential part of the school’s digital footprint, embodying its commitment to holistic education, community engagement, and the development of responsible global citizens."
        aside={aside}
        development={development}
        loading={loading}
      />
    </Container>
  );
};

export default ENewsLetterPage;
