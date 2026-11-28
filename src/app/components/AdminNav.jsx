"use client";
import { startRouteProgress } from "@/app/components/client/RouteProgress";
import ThemeToggle from "@/app/components/client/ThemeToggle";
import authService from "@/appwrite/auth";
import { login, logout } from "@/store/authSlice";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  AcademicCapIcon,
  ArrowRightOnRectangleIcon,
  ArrowTopRightOnSquareIcon,
  Bars3Icon,
  BuildingOffice2Icon,
  ChevronDownIcon,
  ChevronRightIcon,
  HomeIcon,
  MagnifyingGlassIcon,
  SparklesIcon,
  UserGroupIcon,
  UsersIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import logo from "../../../public/logo.png";

const NAV_SECTIONS = [
  {
    id: "home",
    name: "Home",
    Icon: HomeIcon,
    options: [
      { value: "modal", label: "Popup Modal" },
      { value: "heroBanner", label: "Hero Banner" },
      { value: "events", label: "Events & News" },
      { value: "atlCorner", label: "ATL Corner" },
      { value: "calendar", label: "Calendar" },
    ],
  },
  {
    id: "aboutUs",
    name: "About Us",
    Icon: BuildingOffice2Icon,
    options: [{ value: "infrastructure", label: "Infrastructure" }],
  },
  {
    id: "admission",
    name: "Admission",
    Icon: AcademicCapIcon,
    options: [{ value: "admission", label: "Pre-School & Admission" }],
  },
  {
    id: "academics",
    name: "Academics",
    Icon: AcademicCapIcon,
    options: [
      { value: "previousYearPaper", label: "Previous Year Papers" },
      { value: "academicUpdate", label: "Academic Updates" },
      { value: "cbseResult-X", label: "Class X CBSE Result" },
      { value: "cbseResult-XII", label: "Class XII CBSE Result" },
    ],
  },
  {
    id: "beyondCurriculum",
    name: "Beyond Curriculum",
    Icon: SparklesIcon,
    options: [
      { value: "proudMoments", label: "Proud Moments" },
      {
        value: "teacherCareAndDevelopment",
        label: "Teacher Care & Development",
      },
      { value: "internationalVisit", label: "International Visits" },
      { value: "workshopByPrincipal", label: "Workshop by Principal" },
      { value: "excursions", label: "Excursions" },
      { value: "sports", label: "Sports" },
      { value: "clubs", label: "Clubs" },
      { value: "specialEducation", label: "Special Education" },
      {
        value: "studentEnrichmentPrograme",
        label: "Student Enrichment Programme",
      },
      {
        value: "communityOutreachProgram",
        label: "Community Outreach",
      },
      { value: "valueEducation", label: "Value Education" },
      { value: "eNewsLetter", label: "E-Newsletter" },
      {
        value: "nationalAndInternationalDays",
        label: "National & International Days",
      },
      { value: "campusHappening", label: "Campus Happenings" },
      { value: "gallery", label: "Photo Gallery" },
      { value: "galleryVideo", label: "Video Gallery" },
    ],
  },
  {
    id: "faculty",
    name: "Faculty",
    Icon: UsersIcon,
    options: [
      { value: "nkbgsFamily", label: "NKBGS Family" },
      { value: "vacancy", label: "Vacancies" },
    ],
  },
];

export default function AdminNav({ children }) {
  const pathName = usePathname() || "";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [navSearch, setNavSearch] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  // Match active section slug even on nested detail routes like /admin/dashboard/clubs/[id]
  const activeRouteSlug = useMemo(() => {
    const parts = pathName.split("/").filter(Boolean);
    const dashboardIdx = parts.indexOf("dashboard");
    if (dashboardIdx !== -1 && parts[dashboardIdx + 1]) {
      return parts[dashboardIdx + 1];
    }
    return parts[parts.length - 1] || "";
  }, [pathName]);

  const activeMeta = useMemo(() => {
    for (const section of NAV_SECTIONS) {
      const match = section.options.find(
        (opt) => opt.value === activeRouteSlug
      );
      if (match) {
        return { sectionName: section.name, itemLabel: match.label };
      }
    }
    return { sectionName: "Admin", itemLabel: "Dashboard" };
  }, [activeRouteSlug]);

  const filteredSections = useMemo(() => {
    const q = navSearch.trim().toLowerCase();
    if (!q) return NAV_SECTIONS;
    return NAV_SECTIONS.map((section) => {
      const sectionMatches = section.name.toLowerCase().includes(q);
      const matchedOptions = sectionMatches
        ? section.options
        : section.options.filter((opt) =>
            opt.label.toLowerCase().includes(q)
          );
      return { ...section, options: matchedOptions };
    }).filter((section) => section.options.length > 0);
  }, [navSearch]);

  const ensureFreshSession = useCallback(async () => {
    if (!authService.isJwtExpiringSoon()) return;
    try {
      const { user } = await authService.refreshJWT();
      if (user) {
        dispatch(login(user));
      }
    } catch (error) {
      if (
        error?.code === 401 ||
        error?.type === "general_unauthorized_scope"
      ) {
        authService.clearJwtCookie();
        dispatch(logout());
        router.replace("/admin/login");
      }
    }
  }, [dispatch, router]);

  useEffect(() => {
    ensureFreshSession();

    const intervalId = setInterval(ensureFreshSession, 4 * 60 * 1000);
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        ensureFreshSession();
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    };
  }, [ensureFreshSession, pathName]);

  const handleLogout = async () => {
    startRouteProgress();
    try {
      await authService.logout();
    } finally {
      dispatch(logout());
      router.replace("/admin/login");
    }
  };

  const renderNavContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-[#10243A] dark:bg-[#081523] text-white">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-3">
        <Link
          href="/admin/dashboard/modal"
          onClick={() => isMobile && setSidebarOpen(false)}
          className="flex items-center gap-3 min-w-0"
        >
          <div className="relative w-10 h-10 shrink-0 rounded-full bg-white p-1 border border-[#C8A96B]">
            <Image
              src={logo}
              alt="NKBGS Crest"
              fill
              sizes="40px"
              className="object-contain p-0.5"
            />
          </div>
          <div className="min-w-0">
            <span className="block font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8A96B]">
              Content Studio
            </span>
            <span className="block font-serif text-base font-bold text-white truncate">
              NKBGS Admin
            </span>
          </div>
        </Link>

        {isMobile && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-[8px] text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Sidebar Quick Search */}
      <div className="px-4 pt-4 pb-2">
        <div className="relative">
          <MagnifyingGlassIcon className="w-4 h-4 text-[#8A96A3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={navSearch}
            onChange={(e) => setNavSearch(e.target.value)}
            placeholder="Find module..."
            aria-label="Filter dashboard modules"
            className="w-full pl-9 pr-8 py-2 rounded-[8px] text-xs bg-[#0B1C2B]/80 border border-white/15 text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B]"
          />
          {navSearch && (
            <button
              type="button"
              aria-label="Clear module filter"
              onClick={() => setNavSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-white cursor-pointer"
            >
              <XMarkIcon className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Sections */}
      <nav
        aria-label="Admin sections"
        className="flex-1 overflow-y-auto px-3 py-3 space-y-1.5"
      >
        {filteredSections.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-[#8A96A3]">
            No modules match &ldquo;{navSearch}&rdquo;.
          </p>
        ) : (
          filteredSections.map((section) => {
            const hasActiveChild = section.options.some(
              (opt) => opt.value === activeRouteSlug
            );
            const SectionIcon = section.Icon || UserGroupIcon;
            const forceOpen = Boolean(navSearch.trim()) || hasActiveChild;

            return (
              <Disclosure
                as="div"
                key={`${section.id}-${navSearch ? "search" : activeRouteSlug}`}
                defaultOpen={forceOpen}
              >
                {({ open }) => (
                  <div className="rounded-[10px]">
                    <DisclosureButton className="flex w-full items-center justify-between gap-2 px-3 py-2.5 rounded-[8px] text-left font-nav text-xs font-semibold uppercase tracking-[0.12em] text-[#CBD5E1] hover:text-white hover:bg-white/5 transition-colors cursor-pointer">
                      <span className="flex items-center gap-2.5 min-w-0">
                        <SectionIcon className="w-4 h-4 text-[#C8A96B] shrink-0" />
                        <span className="truncate">{section.name}</span>
                      </span>
                      <ChevronDownIcon
                        className={`w-4 h-4 text-[#8A96A3] shrink-0 transition-transform duration-200 ${
                          open ? "rotate-180 text-[#C8A96B]" : ""
                        }`}
                      />
                    </DisclosureButton>

                    <DisclosurePanel className="mt-1 pl-3 pr-1 pb-1 space-y-0.5">
                      {section.options.map((option) => {
                        const isActive = activeRouteSlug === option.value;
                        return (
                          <Link
                            key={option.value}
                            href={`/admin/dashboard/${option.value}`}
                            onClick={() => isMobile && setSidebarOpen(false)}
                            className={`flex items-center justify-between gap-2 px-3 py-2 rounded-[8px] font-nav text-[13px] transition-all duration-150 ${
                              isActive
                                ? "bg-[#C8A96B] text-[#10243A] font-semibold shadow-sm"
                                : "text-[#CBD5E1] hover:text-white hover:bg-white/10 font-medium"
                            }`}
                          >
                            <span className="truncate">{option.label}</span>
                            {isActive && (
                              <ChevronRightIcon className="w-3.5 h-3.5 shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </DisclosurePanel>
                  </div>
                )}
              </Disclosure>
            );
          })
        )}
      </nav>

      {/* Mobile-only Sidebar Footer (Live Site is hidden on xs screens in top bar) */}
      {isMobile && (
        <div className="p-4 border-t border-white/10 bg-[#0B1C2B]/60">
          <Link
            href="/"
            target="_blank"
            onClick={() => setSidebarOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-[8px] border border-[#C8A96B]/40 text-xs font-nav font-semibold text-[#C8A96B] hover:bg-[#C8A96B]/10 transition-colors"
          >
            <span>View Live Site</span>
            <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F4EC] dark:bg-[#0B1C2B] text-[#263445] dark:text-[#E5E0D5] flex transition-colors duration-200">
      {/* Mobile Sidebar Drawer */}
      <Transition show={sidebarOpen}>
        <Dialog
          className="relative z-50 lg:hidden"
          onClose={setSidebarOpen}
        >
          <TransitionChild
            enter="transition-opacity ease-linear duration-250"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-250"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-[#0B1C2B]/70 backdrop-blur-sm" />
          </TransitionChild>

          <div className="fixed inset-0 z-50 flex">
            <TransitionChild
              enter="transition ease-in-out duration-250 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-250 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <DialogPanel className="relative flex w-72 max-w-[85vw] flex-col h-full shadow-2xl border-r border-[#C8A96B]/25">
                {renderNavContent(true)}
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen border-r border-[#C8A96B]/25 shadow-lg">
        {renderNavContent(false)}
      </aside>

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#10243A]/90 backdrop-blur-md border-b border-[#E5E0D5] dark:border-[#1E354D]">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#10243A] dark:text-[#C8A96B]"
              >
                <Bars3Icon className="w-5 h-5" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C8A96B]">
                  <span>Dashboard</span>
                  <ChevronRightIcon className="w-3 h-3" />
                  <span className="truncate">{activeMeta.sectionName}</span>
                </div>
                <h1 className="font-serif text-lg sm:text-xl font-bold text-[#10243A] dark:text-white truncate">
                  {activeMeta.itemLabel}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/"
                target="_blank"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] hover:border-[#C8A96B] font-nav text-xs font-semibold text-[#10243A] dark:text-[#CBD5E1] transition-colors"
              >
                <span>Live Site</span>
                <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5 text-[#C8A96B]" />
              </Link>

              <ThemeToggle />

              <button
                onClick={handleLogout}
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 hover:bg-rose-600 hover:text-white hover:border-rose-600 font-nav text-xs font-semibold transition-colors cursor-pointer"
              >
                <ArrowRightOnRectangleIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
