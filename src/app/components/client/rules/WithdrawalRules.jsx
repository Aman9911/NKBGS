import React from "react";

const WITHDRAWAL_RULES = [
  "Before withdrawing a student from the school, a calendar month notice is to be given. Leaving certificate will be issued only on receipt of written application from the parents/guardians and after all the dues, including the tuition fees for the whole year, to the school have been paid in full.",
  "Name of pupil failing two years in succession in the same class will be struck off the rolls and considered withdrawn.",
  "In case a student is not granted promotion but is willing to continue his/her studies in the same class in the next school session, the guardian should notify the school in this regard before the beginning of school session and the concerned student is required to be present on the opening day of the new session.",
  "Names of pupils who have been absent from school for a period of over 10 days without prior permission are liable to be struck off the rolls and may not be readmitted.",
  "Irregular attendance, habitual idleness and neglect of homework, disobedience, disrespect to members of the school staff or bad moral influence will result in removal of the student from the school.",
  "Notwithstanding anything in this prospectus, the school authorities may at their discretion call any parent at any time to take his/her ward out of school.",
];

const WithdrawalRules = ({ searchQuery = "" }) => {
  const query = searchQuery.trim().toLowerCase();
  const filtered = WITHDRAWAL_RULES.map((rule, idx) => ({ rule, num: idx + 1 })).filter(
    ({ rule }) => !query || rule.toLowerCase().includes(query)
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
            Withdrawal &amp; Transfer Rules
          </h2>
          <p className="text-sm text-[#687887] dark:text-[#8A96A3] mt-1">
            Notice requirements, clearance of dues, and re-admission policies
          </p>
        </div>
        <span className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
          Showing {filtered.length} of {WITHDRAWAL_RULES.length} guidelines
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

export default WithdrawalRules;
