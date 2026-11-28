"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const WINGS = [
  { label: "Primary (Classes III–V)", href: "/primary" },
  { label: "Middle (Classes VI–VIII)", href: "/middle" },
  { label: "Secondary (Classes IX–X)", href: "/secondary" },
  { label: "Senior Secondary (Classes XI–XII)", href: "/seniorSecondary" },
];

const AcademicWingTabs = () => {
  const pathname = usePathname();

  return (
    <div className="flex justify-center">
      <div className="inline-flex flex-wrap justify-center gap-2 bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] p-2 shadow-[0_6px_24px_rgba(16,36,58,0.05)]">
        {WINGS.map((wing) => {
          const isActive = pathname === wing.href;
          return (
            <Link
              key={wing.href}
              href={wing.href}
              className={`py-2 px-4 rounded-[8px] font-nav text-xs sm:text-sm transition-all duration-[250ms] ${
                isActive
                  ? "font-semibold bg-[#10243A] text-[#C8A96B] border border-[#C8A96B]"
                  : "font-medium text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-[#C8A96B] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
              }`}
            >
              {wing.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AcademicWingTabs;
