import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { IoCallOutline, IoLocationOutline, IoMailOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-[#0B1C2B] text-white border-t-2 border-[#C8A96B]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* School Brand & Description */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-14 h-14 shrink-0 rounded-full bg-white p-1 border border-[#C8A96B]">
                <Image
                  src="/logo.png"
                  alt="NKBGS Logo"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-semibold text-white tracking-wide">
                  N.K. Bagrodia Global School
                </h2>
                <p className="font-nav text-[11px] font-semibold text-[#C8A96B] uppercase tracking-[0.2em] mt-0.5">
                  Excellence • Integrity • Global Vision
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#8A96A3] leading-relaxed max-w-md">
              Managed by Seth Sagarmal Bagrodia Charitable Trust, NKBGS is
              dedicated to nurturing academically accomplished, value-rooted,
              and globally aware learners in Dwarka, New Delhi.
            </p>

            <div className="w-14 h-[1px] bg-[#C8A96B]/60" />

            <div className="space-y-2.5 text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <IoLocationOutline className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5" />
                <span className="text-[#8A96A3]">
                  Sector-17, Phase-II, Dwarka, New Delhi - 110078 (India)
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <IoMailOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <a
                  href="mailto:nkbglobalschool@gmail.com"
                  className="text-white/90 hover:text-[#C8A96B] transition-colors duration-[250ms]"
                >
                  nkbglobalschool@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <IoCallOutline className="w-4 h-4 text-[#C8A96B] shrink-0" />
                <span className="text-white/90">+91-11-42801001, 42801002</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Quick Links
            </h3>
            <div className="w-8 h-[1px] bg-[#C8A96B]/50" />
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/ourVision" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Our Vision
                </Link>
              </li>
              <li>
                <Link href="/admissionProcess" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Admission Process
                </Link>
              </li>
              <li>
                <Link href="/admissionEnquiry" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Admission Enquiry
                </Link>
              </li>
              <li>
                <Link href="/contactUs" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/parentsFeedback" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Parent&apos;s Feedback
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics & Campus */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Academics
            </h3>
            <div className="w-8 h-[1px] bg-[#C8A96B]/50" />
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>
                <Link href="/cbseResult-X" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Class X CBSE Result
                </Link>
              </li>
              <li>
                <Link href="/cbseResult-XII" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Class XII CBSE Result
                </Link>
              </li>
              <li>
                <Link href="/academicUpdate" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Academic Updates
                </Link>
              </li>
              <li>
                <Link href="/campusHappening" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Campus Happening
                </Link>
              </li>
              <li>
                <Link href="/gallery/photo" className="hover:text-[#C8A96B] transition-colors duration-[250ms]">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Portals */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
              Connect With Us
            </h3>
            <div className="w-8 h-[1px] bg-[#C8A96B]/50" />
            <p className="text-sm text-[#8A96A3] leading-relaxed">
              Follow school announcements, proud moments, and campus events.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-[#C8A96B]/40 bg-[#10243A] flex items-center justify-center text-white hover:bg-[#C8A96B] hover:text-[#10243A] transition-all duration-[250ms] cursor-pointer"
              >
                <FaFacebookF className="w-4 h-4" />
              </span>
              <span
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#C8A96B]/40 bg-[#10243A] flex items-center justify-center text-white hover:bg-[#C8A96B] hover:text-[#10243A] transition-all duration-[250ms] cursor-pointer"
              >
                <FaInstagram className="w-4 h-4" />
              </span>
              <span
                aria-label="Twitter"
                className="w-10 h-10 rounded-full border border-[#C8A96B]/40 bg-[#10243A] flex items-center justify-center text-white hover:bg-[#C8A96B] hover:text-[#10243A] transition-all duration-[250ms] cursor-pointer"
              >
                <FaTwitter className="w-4 h-4" />
              </span>
              <span
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full border border-[#C8A96B]/40 bg-[#10243A] flex items-center justify-center text-white hover:bg-[#C8A96B] hover:text-[#10243A] transition-all duration-[250ms] cursor-pointer"
              >
                <FaLinkedin className="w-4 h-4" />
              </span>
              <Link
                href="https://www.youtube.com/channel/UCdPTUiOWTilDjW55OlMAWCA"
                target="_blank"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-[#C8A96B]/40 bg-[#10243A] flex items-center justify-center text-white hover:bg-[#C8A96B] hover:text-[#10243A] transition-all duration-[250ms]"
              >
                <FaYoutube className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Divider & Copyright Bar */}
      <div className="border-t border-[#C8A96B]/25 bg-[#081521]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#8A96A3]">
          <p>
            &copy; {new Date().getFullYear()} N.K. Bagrodia Global School (NKBGS). All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-nav">
            <Link href="/rules" className="hover:text-[#C8A96B] transition-colors">
              Rules &amp; Regulations
            </Link>
            <Link href="/proudMoments" className="hover:text-[#C8A96B] transition-colors">
              Proud Moments
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
