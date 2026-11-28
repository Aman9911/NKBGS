"use client";
import { memo } from "react";
import DisplayLife from "./DisplayLife";
import SectionHeader from "@/app/components/ui/SectionHeader";

const data = [
  { name: "Innovation", image: "/images/life/innovation.jpeg" },
  { name: "Mathematics", image: "/images/life/mathematics.jpg" },
  { name: "Physics", image: "/images/life/physics.jpeg" },
  { name: "Arts", image: "/images/life/art.jpg" },
  { name: "Computing", image: "/images/life/computing.jpeg" },
  { name: "Technology", image: "/images/life/technology.jpg" },
];

const Life = () => {
  return (
    <div className="w-full">
      <SectionHeader
        eyebrow="Transforming Ideas into IMPACT"
        title="Teaching Methodology &amp; Life at NKBGS"
        subtitle="Six foundational pillars—Innovation, Mathematics, Physics, Arts, Computing &amp; Technology—uniting to create lasting IMPACT."
        dark
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
        {data.map((item) => (
          <DisplayLife key={item.name} name={item.name} image={item.image} />
        ))}
      </div>
    </div>
  );
};

export default memo(Life);
