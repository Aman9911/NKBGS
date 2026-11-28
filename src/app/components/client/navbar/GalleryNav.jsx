"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhotoIcon, VideoCameraIcon } from "@heroicons/react/24/outline";

const sortOptions = [
  { name: "Photo Albums", href: "photo", Icon: PhotoIcon },
  { name: "Videos", href: "video", Icon: VideoCameraIcon },
];

export default function GalleryNav({ children }) {
  const pathname = usePathname()?.split("/").filter(Boolean).pop();

  return (
    <Container>
      <PageHeader
        eyebrow="Campus Moments"
        title="Photo &amp; Video Gallery"
        subtitle="Explore memorable celebrations, academic showcases, and campus life at NKBGS."
      />
      <div className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        <div className="flex justify-center">
          <nav
            aria-label="Gallery media type"
            className="inline-flex items-center gap-1.5 rounded-[12px] bg-white dark:bg-[#10243A] border border-[#E5E0D5] dark:border-[#1E354D] p-1.5 shadow-[0_6px_20px_rgba(16,36,58,0.06)]"
          >
            {sortOptions.map(({ name, href, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={`/gallery/${href}`}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex items-center gap-2 py-2 px-5 rounded-[8px] font-nav text-xs sm:text-sm font-semibold transition-all duration-[250ms] ${
                    active
                      ? "bg-[#10243A] text-[#C8A96B] dark:bg-[#C8A96B] dark:text-[#10243A] shadow-sm"
                      : "text-[#687887] dark:text-[#CBD5E1] hover:text-[#10243A] dark:hover:text-white hover:bg-[#F7F4EC] dark:hover:bg-[#0B1C2B]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div>{children}</div>
      </div>
    </Container>
  );
}
