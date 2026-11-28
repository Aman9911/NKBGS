import React from "react";

const LEAVE_RULES = [
  "Leave will be sanctioned when applied on the prescribed form only.",
  "Leave exceeding two days shall require the prior sanction of the Principal/Vice Principal. Those students who are absent on the first day of the Academic Session will lose their seat unless a written application, stating a sound reason for absence is submitted to the Principal well in time and is sanctioned by her.",
  "Leave of absence will not ordinarily be granted on the first day of the academic session, last day before every vacation and re-opening days after summer and winter vacations. In case of an emergency, the school authorities must be informed well in time and the leave must be sanctioned by the Principal/Vice Principal.",
  "In case your ward needs leave, the application should reach the school at least one day in advance and for any unforeseen happenings or sickness it should reach on the same day before interval.",
  "Absence upto 3 days without prior intimation to school debars the students from attending the school unless the parents in person explain and submit a written application mentioning the reason of absence and non submission of leave application on the joining date.",
  "In case of medical leave for more than 3 days, a medical certificate supported by medical prescription of the concerned hospital from which treatment is being taken is to be submitted along with the application.",
  "Leave on exam days is not granted generally, but in case of any unforeseen circumstances parents must meet the Principal/Vice Principal either one day prior to the exam or on the day of the exam and get the leave sanctioned.",
  "Students will not be granted leave on the day before the Summative Assessment.",
  "More than 10 days leave will not be granted at a time but prolonged illness or exceptional cases supported by authentic documents could be considered by the Principal/Vice Principal on the basis of a justified and good cause.",
  "Without prior sanction of leave or any written information if a student remains absent from the school for more than six consecutive days, it is tantamount to voluntary withdrawal of the pupil by the parent and in such case the name will be automatically struck off from the attendance register. In case you wish to re-join, it will be granted on written assurance that the same will not be repeated. An application with an explanatory reason of absence along with the receipt of the deposit of a fine of 2000/- at school is a pre-requisite for re-joining within a month from the date of absence.",
];

const LeaveRules = ({ searchQuery = "" }) => {
  const query = searchQuery.trim().toLowerCase();
  const filtered = LEAVE_RULES.map((rule, idx) => ({ rule, num: idx + 1 })).filter(
    ({ rule }) => !query || rule.toLowerCase().includes(query)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
            Leave &amp; Attendance Rules
          </h2>
          <p className="text-sm text-[#687887] dark:text-[#8A96A3] mt-1">
            Sanction procedures, medical documentation, and examination attendance norms
          </p>
        </div>
        <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
          Showing {filtered.length} of {LEAVE_RULES.length} guidelines
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-10 text-center text-[#687887] dark:text-[#CBD5E1]">
          No rules matched &ldquo;{searchQuery}&rdquo;. Try another keyword.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filtered.map(({ rule, num }) => (
            <div
              key={num}
              className="flex items-start gap-4 p-5 sm:p-6 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_4px_18px_rgba(16,36,58,0.04)] hover:border-[#C8A96B] transition-colors duration-[250ms]"
            >
              <span className="shrink-0 w-9 h-9 rounded-[8px] bg-[#10243A] border border-[#C8A96B]/60 text-[#C8A96B] font-nav text-xs font-semibold flex items-center justify-center">
                {String(num).padStart(2, "0")}
              </span>
              <p className="text-sm sm:text-[15px] leading-[1.75] text-[#263445] dark:text-[#E5E0D5]">
                {rule}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LeaveRules;
