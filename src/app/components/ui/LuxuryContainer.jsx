import React from "react";

const LuxuryContainer = ({ children, className = "" }) => {
  return (
    <div className={`max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
};

export default LuxuryContainer;
