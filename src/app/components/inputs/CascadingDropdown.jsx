import React from "react";

const CascadingDropdown = ({
  label,
  value = "",
  options = [],
  handleCategoryChange,
}) => {
  return (
    <div className="w-full">
      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#10243A] dark:text-[#C8A96B] mb-1.5">
        {label}
      </label>
      <select
        value={value}
        onChange={handleCategoryChange}
        aria-label={`Filter by ${label}`}
        className="w-full px-3 py-2 rounded-[8px] text-sm bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-white focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors"
      >
        <option value="">All {label}s</option>
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CascadingDropdown;
