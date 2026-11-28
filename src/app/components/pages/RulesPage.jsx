"use client";
import Container from "@/app/components/client/Container";
import LeaveRules from "@/app/components/client/rules/LeaveRules";
import SchoolRules from "@/app/components/client/rules/SchoolRules";
import WithdrawalRules from "@/app/components/client/rules/WithdrawalRules";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import PageHeader from "@/app/components/ui/PageHeader";
import { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";

const TABS = [
  { name: "School Rules", count: 19 },
  { name: "Leave Rules", count: 10 },
  { name: "Withdrawal Rules", count: 6 },
];

const RulesPage = () => {
  const [selectedItem, setSelectedItem] = useState("School Rules");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <Container>
      <PageHeader
        eyebrow="Code of Conduct &amp; Policies"
        title="Rules &amp; Regulations"
        subtitle="Guiding standards that foster discipline, safety, mutual respect, and academic integrity across the N.K. Bagrodia Global School community."
      />

      {/* Main Content */}
      <section className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Controls: Segmented Tabs + Keyword Filter */}
        <div className="bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] p-4 sm:p-5 shadow-[0_6px_24px_rgba(16,36,58,0.05)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const isActive = selectedItem === tab.name;
              return (
                <button
                  key={tab.name}
                  type="button"
                  onClick={() => {
                    setSelectedItem(tab.name);
                    setSearchQuery("");
                  }}
                  className={`inline-flex items-center gap-2 py-2.5 px-4 sm:px-5 rounded-[8px] font-nav text-sm transition-all duration-[250ms] ${
                    isActive
                      ? "font-semibold bg-[#10243A] text-white border border-[#C8A96B]"
                      : "font-medium bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#687887] dark:text-[#CBD5E1] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] hover:text-[#10243A] dark:hover:text-[#C8A96B]"
                  }`}
                >
                  <span>{tab.name}</span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      isActive
                        ? "bg-[#C8A96B] text-[#10243A]"
                        : "bg-white dark:bg-[#10243A] text-[#687887] dark:text-[#8A96A3] border border-[#E5E0D5] dark:border-[#1E354D]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <IoSearchOutline className="w-4 h-4 text-[#8A96A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${selectedItem.toLowerCase()}...`}
              className="w-full pl-10 pr-4 py-2.5 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B]"
            />
          </div>
        </div>

        {/* Selected Section */}
        {selectedItem === "School Rules" && (
          <SchoolRules searchQuery={searchQuery} />
        )}
        {selectedItem === "Leave Rules" && (
          <LeaveRules searchQuery={searchQuery} />
        )}
        {selectedItem === "Withdrawal Rules" && (
          <WithdrawalRules searchQuery={searchQuery} />
        )}

        {/* Assistance Callout */}
        <div className="rounded-[12px] bg-[#10243A] border border-[#C8A96B]/40 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Parent &amp; Student Support
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-1">
              Need Clarification on School Policies?
            </h2>
            <p className="text-sm text-[#E5E0D5]/80 mt-1">
              Our school administration office is happy to assist with leave forms, transfer requests, or campus guidelines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LuxuryButton href="/contactUs" variant="primary">
              Contact Administration
            </LuxuryButton>
            <LuxuryButton href="/admissionProcess" variant="secondaryDark">
              Admission Process
            </LuxuryButton>
          </div>
        </div>
      </section>
    </Container>
  );
};

export default RulesPage;
