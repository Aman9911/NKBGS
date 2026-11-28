import React from "react";

const ADMISSION_RULES = [
  "It is compulsory for all students to complete 75% attendance before every exam to make them eligible to sit for the examination. In case attendance is short, students will not be eligible for promotion/any academic award.",
  "All children are expected to attend school on the opening day after every vacation and must be present before closing for the vacation. Those absent because of sickness must present a medical certificate with a covering letter within 3 days of absence through Fax or a representative.",
  "A child returning to school after suffering from an infectious or contagious disease should produce a fitness certificate from a doctor.",
  "Only those students will be put 'on duty' who represent the school while playing a tournament, a sport or participate in any other event. Any student, not representing the school, will have no such claim.",
];

const AdmissionRules = () => {
  return (
    <div className="rounded-[12px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] p-5 sm:p-8">
      <ol className="space-y-3">
        {ADMISSION_RULES.map((rule, index) => (
          <li
            key={index}
            className="flex items-start gap-4 p-4 rounded-[10px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D]"
          >
            <span className="shrink-0 w-8 h-8 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/50 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center mt-0.5">
              {String(index + 1).padStart(2, "0")}
            </span>
            <p className="text-sm sm:text-base leading-[1.7] text-[#263445] dark:text-[#E5E0D5]">
              {rule}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default AdmissionRules;
