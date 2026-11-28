"use client";

const Button = ({
  label,
  classname,
  onClick,
  disabled,
  outline,
  small,
  icon: Icon,
  type = "button",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`relative ${classname} disabled:opacity-70 shadow-sm active:translate-y-0.5 disabled:cursor-not-allowed rounded-[8px] font-nav transition-all duration-[250ms] w-full sm:w-auto px-6
      ${outline ? "bg-transparent hover:bg-[#C8A96B]/10" : "bg-[#C8A96B] hover:bg-[#B59454]"}
      ${outline ? "border-[#C8A96B]" : "border-[#C8A96B]"} 
      ${outline ? "text-[#10243A] dark:text-white" : "text-[#10243A]"}
      ${small ? "py-1.5 text-sm font-medium border-[1px]" : "py-3 text-sm font-semibold border"}
      `}
    >
      {Icon && <Icon size={24} className="absolute left-4 top-3" />}
      {label}
    </button>
  );
};

export default Button;
