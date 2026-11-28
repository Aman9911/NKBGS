"use client";

const Container = ({ children }) => {
  return (
    <div className="flex flex-col justify-center items-center w-full mt-14 md:mt-[4.5rem] lg:mt-[6rem] bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] min-h-[calc(100vh-6rem)]">
      {children}
    </div>
  );
};

export default Container;
