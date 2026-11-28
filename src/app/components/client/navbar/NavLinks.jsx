"use client";
import infrastructureService from "@/appwrite/appwriteInfrastructure";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { memo, useEffect, useState } from "react";
import { IoChevronDown, IoChevronForward } from "react-icons/io5";

const links = [
  {
    name: "About us",
    submenu: true,
    sublinks: [
      {
        Head: "Rule & Regulations",
        link: "/rules",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Our Vision",
        link: "/ourVision",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "PTA body",
        link: "/ptaBody",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Infrastructure",
        link: "",
        submenu: true,
        sublink: [
          { name: "Transport", link: "/infrastructure/TRANSPORT" },
          { name: "Sick Bay", link: "/infrastructure/SICK_BAY" },
          { name: "Smart Class", link: "/infrastructure/SMART_CLASSES" },
          { name: "Labs", link: "/infrastructure/LABS" },
          { name: "Language Lab", link: "/infrastructure/LANGUAGE_LAB" },
          { name: "Library", link: "/infrastructure/LIBRARY" },
        ],
      },
      {
        Head: "Parent's Feedback",
        link: "/parentsFeedback",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Contact us",
        link: "/contactUs",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
    ],
  },
  {
    name: "Admission",
    submenu: true,
    sublinks: [
      {
        Head: "Admission Process",
        link: "/admissionProcess",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Admission Enquiry",
        link: "/admissionEnquiry",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Pre School Admission",
        link: "/preSchoolAdmission",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
    ],
  },
  {
    name: "Academics",
    submenu: true,
    sublinks: [
      {
        Head: "Primary",
        link: "/primary",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Middle",
        link: "/middle",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Secondary",
        link: "/secondary",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Senior Secondary",
        link: "/seniorSecondary",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Previous year paper",
        link: "",
        submenu: true,
        sublink: [
          { name: "Class III", link: "/previousYearPaper/classIII" },
          { name: "Class IV", link: "/previousYearPaper/classIV" },
          { name: "Class V", link: "/previousYearPaper/classV" },
          { name: "Class VI", link: "/previousYearPaper/classVI" },
          { name: "Class VII", link: "/previousYearPaper/classVII" },
          { name: "Class VIII", link: "/previousYearPaper/classVIII" },
          { name: "Class IX", link: "/previousYearPaper/classIX" },
          { name: "Class X", link: "/previousYearPaper/classX" },
          { name: "Class XI", link: "/previousYearPaper/classXI" },
          { name: "Class XII", link: "/previousYearPaper/classXII" },
        ],
      },
      {
        Head: "CCE and CBSE initiatives",
        link: "/cceAndCbseInitiatives",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "CBSE Result",
        link: "",
        submenu: true,
        sublink: [
          { name: "Class X CBSE Result", link: "/cbseResult-X" },
          { name: "Class XII CBSE Result", link: "/cbseResult-XII" },
        ],
      },
      {
        Head: "Academic Update",
        link: "/academicUpdate",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
    ],
  },
  {
    name: "Beyond Curriculum",
    submenu: true,
    sublinks: [
      {
        Head: "Proud Moments",
        link: "/proudMoments",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Teacher care & Development",
        link: "/teacherCareAndDevelopment",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Workshop by Principal",
        link: "/workshopByPrincipal",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "International visit",
        link: "/internationalVisit",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Excursions",
        link: "/excursions",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Sports",
        link: "/sports",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Clubs",
        link: "/clubs",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Special Education",
        link: "/specialEducation",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Student Enrichment Programe",
        link: "/studentEnrichmentPrograme",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Photo Gallery",
        link: "/gallery/photo",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Community Outreach Program",
        link: "/communityOutreachProgram",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Value Education",
        link: "/valueEducation",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "National and International Days",
        link: "/nationalAndInternationalDays",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Campus Happening",
        link: "/campusHappening",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
    ],
  },
  {
    name: "Faculty",
    submenu: true,
    sublinks: [
      {
        Head: "NKBGS Family",
        link: "/nkbgsFamily",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
      {
        Head: "Vacancy",
        link: "/vacancy",
        submenu: false,
        sublink: [{ name: "", link: "/" }],
      },
    ],
  },
];

const NavLinks = ({ mode = "desktop", setOpen }) => {
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [infra, setInfra] = useState([]);
  const pathname = usePathname();

  useEffect(() => {
    infrastructureService
      .getInfrastructure()
      .then((data) => {
        if (data?.documents?.length) {
          const finalData = data.documents.map(({ title, ...rest }) => ({
            name: title,
            ...rest,
            link: `/infrastructure/${title.split(" ").join("_")}`,
          }));
          setInfra(finalData);
        }
      })
      .catch((error) => {
        console.error("Failed to load infrastructure nav items:", error);
      });
  }, []);

  const getNestedItems = (sublinkItem) => {
    if (sublinkItem.Head === "Infrastructure" && infra.length > 0) {
      return infra;
    }
    return sublinkItem.sublink;
  };

  const isGroupActive = (link) =>
    link.sublinks.some((s) => {
      if (s.link && s.link !== "/" && pathname.startsWith(s.link)) return true;
      return s.sublink?.some(
        (nested) => nested.link && nested.link !== "/" && pathname.startsWith(nested.link)
      );
    });

  if (mode === "mobile") {
    return (
      <>
        {links.map((link) => {
          const isHeadingOpen = heading === link.name;
          const activeGroup = isGroupActive(link);
          return (
            <li key={link.name} className="rounded-[8px] overflow-hidden">
              <button
                type="button"
                onClick={() => setHeading(isHeadingOpen ? "" : link.name)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-[8px] text-sm font-semibold transition-colors ${
                  isHeadingOpen || activeGroup
                    ? "bg-[#193452] text-[#C8A96B]"
                    : "text-white hover:bg-[#193452]/60 hover:text-[#C8A96B]"
                }`}
              >
                <span>{link.name}</span>
                {link.submenu && (
                  <IoChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isHeadingOpen ? "rotate-180 text-[#C8A96B]" : "text-[#8A96A3]"
                    }`}
                  />
                )}
              </button>

              {link.submenu && isHeadingOpen && (
                <ul className="mt-1 ml-3 pl-3 border-l border-[#C8A96B]/40 space-y-0.5 py-1">
                  {link.sublinks.map((slinks) => {
                    const isSubOpen = subHeading === slinks.Head;
                    const nestedItems = getNestedItems(slinks);

                    return (
                      <li key={slinks.Head}>
                        {slinks.submenu ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                setSubHeading(isSubOpen ? "" : slinks.Head)
                              }
                              className="w-full flex items-center justify-between px-3 py-2 rounded-[8px] text-sm font-medium text-[#E5E0D5] hover:bg-[#193452]/70 hover:text-[#C8A96B] transition-colors"
                            >
                              <span>{slinks.Head}</span>
                              <IoChevronDown
                                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                  isSubOpen ? "rotate-180 text-[#C8A96B]" : "text-[#8A96A3]"
                                }`}
                              />
                            </button>
                            {isSubOpen && (
                              <ul className="mt-1 ml-3 pl-3 border-l border-[#C8A96B]/30 space-y-0.5 py-1">
                                {nestedItems.map((slink, idx) => (
                                  <li key={`${slink.link}-${idx}`}>
                                    <Link
                                      href={slink.link}
                                      onClick={() => setOpen?.(false)}
                                      className="block px-3 py-1.5 rounded-[8px] text-xs font-medium text-[#E5E0D5]/85 hover:text-[#C8A96B] transition-colors"
                                    >
                                      {slink.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        ) : (
                          <Link
                            href={slinks.link}
                            onClick={() => setOpen?.(false)}
                            className={`block px-3 py-2 rounded-[8px] text-sm font-medium transition-colors ${
                              pathname === slinks.link
                                ? "text-[#C8A96B]"
                                : "text-[#E5E0D5] hover:text-[#C8A96B]"
                            }`}
                          >
                            {slinks.Head}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </>
    );
  }

  return (
    <>
      {links.map((link) => {
        const isWideMenu = link.sublinks.length > 8;
        const alignRight =
          link.name === "Faculty" || link.name === "Beyond Curriculum";
        const activeGroup = isGroupActive(link);

        return (
          <li key={link.name} className="relative group/menu">
            <button
              type="button"
              className={`relative flex items-center gap-1 px-2.5 xl:px-3 py-2 text-sm font-medium transition-colors duration-[250ms] whitespace-nowrap ${
                activeGroup
                  ? "text-[#C8A96B]"
                  : "text-white/90 hover:text-[#C8A96B]"
              }`}
            >
              <span>{link.name}</span>
              {link.submenu && (
                <IoChevronDown className="w-3.5 h-3.5 text-[#C8A96B]/80 transition-transform duration-200 group-hover/menu:rotate-180" />
              )}
              {activeGroup && (
                <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] bg-[#C8A96B]" />
              )}
            </button>

            {link.submenu && (
              <div
                className={`absolute top-full pt-3 hidden group-hover/menu:block hover:block z-50 ${
                  alignRight ? "right-0" : "left-0"
                }`}
              >
                <div
                  className={`bg-white dark:bg-[#10243A] rounded-[12px] shadow-[0_18px_40px_rgba(11,28,43,0.18)] border border-[#E5E0D5] dark:border-[#1E354D] border-t-2 border-t-[#C8A96B] p-3 ${
                    isWideMenu ? "w-[540px]" : "w-64"
                  }`}
                >
                  <ul
                    className={
                      isWideMenu
                        ? "grid grid-cols-2 gap-1"
                        : "flex flex-col gap-0.5"
                    }
                  >
                    {link.sublinks.map((mysublinks) => {
                      const isSubOpen = subHeading === mysublinks.Head;
                      const nestedItems = getNestedItems(mysublinks);

                      return (
                        <li key={mysublinks.Head}>
                          {mysublinks.submenu ? (
                            <div>
                              <button
                                type="button"
                                onClick={() =>
                                  setSubHeading(
                                    isSubOpen ? "" : mysublinks.Head
                                  )
                                }
                                className={`w-full flex items-center justify-between px-3 py-2 rounded-[8px] text-sm font-medium transition-colors duration-[250ms] ${
                                  isSubOpen
                                    ? "bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B]"
                                    : "text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B] hover:text-[#10243A] dark:hover:text-[#C8A96B]"
                                }`}
                              >
                                <span>{mysublinks.Head}</span>
                                <IoChevronForward
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    isSubOpen
                                      ? "rotate-90 text-[#C8A96B]"
                                      : "text-[#8A96A3]"
                                  }`}
                                />
                              </button>
                              {isSubOpen && (
                                <ul className="mt-1 ml-2 pl-2.5 border-l-2 border-[#C8A96B]/60 space-y-0.5 max-h-56 overflow-y-auto">
                                  {nestedItems.map((slink, idx) => (
                                    <li key={`${slink.link}-${idx}`}>
                                      <Link
                                        href={slink.link}
                                        className="block px-2.5 py-1.5 rounded-[8px] text-xs font-medium text-[#687887] dark:text-[#CBD5E1] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors"
                                      >
                                        {slink.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ) : (
                            <Link
                              href={mysublinks.link}
                              className={`block px-3 py-2 rounded-[8px] text-sm font-medium transition-colors duration-[250ms] ${
                                pathname === mysublinks.link
                                  ? "bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#10243A] dark:text-[#C8A96B] font-semibold"
                                  : "text-[#263445] dark:text-[#E5E0D5] hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B] hover:text-[#10243A] dark:hover:text-[#C8A96B]"
                              }`}
                            >
                              {mysublinks.Head}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}
          </li>
        );
      })}
    </>
  );
};

export default memo(NavLinks);
