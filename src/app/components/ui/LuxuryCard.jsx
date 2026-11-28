import React from "react";

const LuxuryCard = ({ children, className = "" }) => {
  return (
    <div
      className={`bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] rounded-[12px] shadow-[0_6px_24px_rgba(16,36,58,0.06)] transition-all duration-[250ms] ${className}`}
    >
      {children}
    </div>
  );
};

export default LuxuryCard;
