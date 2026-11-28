import Link from "next/link";
import React from "react";

const VARIANT_CLASSES = {
  primary:
    "bg-[#C8A96B] text-[#10243A] border border-[#C8A96B] hover:bg-[#B59454] hover:border-[#B59454]",
  secondary:
    "bg-transparent border border-[#C8A96B] text-[#10243A] dark:text-white hover:bg-[#C8A96B]/12",
  secondaryDark:
    "bg-transparent border border-[#C8A96B] text-white hover:bg-[#C8A96B]/15",
  navy:
    "bg-[#10243A] text-white border border-[#10243A] hover:bg-[#193452]",
};

const LuxuryButton = ({
  href,
  children,
  variant = "primary",
  className = "",
  target,
  onClick,
  type = "button",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] font-nav text-sm font-semibold tracking-wide transition-all duration-[250ms] ease-out hover:-translate-y-0.5 cursor-pointer whitespace-nowrap";
  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${className}`;

  if (href) {
    return (
      <Link href={href} target={target} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
};

export default LuxuryButton;
