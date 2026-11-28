"use client";
import Container from "@/app/components/client/Container";
import PageHeader from "@/app/components/ui/PageHeader";
import LuxuryButton from "@/app/components/ui/LuxuryButton";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  IoArrowForward,
  IoCallOutline,
  IoLocationOutline,
  IoMailOutline,
  IoTimeOutline,
} from "react-icons/io5";

const inputClass =
  "w-full px-4 py-3 rounded-[8px] text-sm bg-[#F7F4EC] dark:bg-[#0B1C2B] border border-[#E5E0D5] dark:border-[#1E354D] text-[#263445] dark:text-white placeholder:text-[#8A96A3] focus:outline-none focus:border-[#C8A96B] focus:ring-1 focus:ring-[#C8A96B] transition-colors duration-[250ms]";

const labelClass =
  "block font-nav text-xs font-semibold uppercase tracking-wider text-[#10243A] dark:text-[#C8A96B] mb-2";

const ContactUsPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("/api/sendEmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success(
          "Your message has been sent! We'll get back to you soon.",
          { position: "top-right" }
        );
        reset();
      } else {
        toast.error("Failed to send message. Please try again later.", {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again.", {
        position: "top-right",
      });
    }
  };

  return (
    <Container>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="We welcome inquiries from parents, prospective families, and community members."
      />

      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
        {/* Top Row: Contact Details Card + Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Information Panel */}
          <div className="lg:col-span-5 rounded-[12px] bg-[#10243A] text-white border border-[#C8A96B]/40 shadow-[0_10px_30px_rgba(11,28,43,0.14)] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C8A96B]" />
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  School Office
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
                Reach Our Campus
              </h2>
              <p className="mt-3 text-sm text-[#E5E0D5]/85 leading-relaxed">
                Our administrative and admissions team is ready to assist you
                with campus visits, general queries, and parent support.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoLocationOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Address
                    </h3>
                    <p className="text-sm text-white/90 mt-1 leading-relaxed">
                      N.K. Bagrodia Global School, Sector-17, Phase-II, Dwarka,
                      New Delhi - 110078 (India)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoMailOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Email
                    </h3>
                    <a
                      href="mailto:nkbglobalschool@gmail.com"
                      className="block text-sm text-white/90 hover:text-[#C8A96B] transition-colors mt-1"
                    >
                      nkbglobalschool@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoCallOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Phone
                    </h3>
                    <p className="text-sm text-white/90 mt-1">
                      +91-11-42801001, 42801002
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-[8px] bg-[#0B1C2B] border border-[#C8A96B]/50 text-[#C8A96B] flex items-center justify-center shrink-0">
                    <IoTimeOutline className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-nav text-xs font-semibold uppercase tracking-wider text-[#C8A96B]">
                      Office Hours
                    </h3>
                    <p className="text-sm text-white/90 mt-1">
                      Monday – Saturday • 8:00 AM – 2:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#C8A96B]/25">
              <p className="text-xs text-[#E5E0D5]/80 mb-3">
                Looking for new student admission?
              </p>
              <LuxuryButton
                href="/admissionEnquiry"
                variant="secondaryDark"
                className="w-full"
              >
                Go to Admission Enquiry
                <IoArrowForward className="w-4 h-4" />
              </LuxuryButton>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-white dark:bg-[#10243A] rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8 flex flex-col justify-center">
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1px] w-7 bg-[#C8A96B]" />
                <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                  Write to Us
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#10243A] dark:text-white">
                Send Us a Message
              </h2>
              <div className="w-12 h-[2px] bg-[#C8A96B] mt-3" />
            </div>

            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className={inputClass}
                    placeholder="Your full name"
                    {...register("name", { required: "Name is required" })}
                  />
                  {errors.name && (
                    <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className={inputClass}
                    placeholder="10-digit mobile number"
                    {...register("phone", {
                      required: "Phone is required",
                      pattern: {
                        value: /^\d{10}$/,
                        message: "Please enter a valid 10-digit phone number",
                      },
                    })}
                  />
                  {errors.phone && (
                    <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={inputClass}
                  placeholder="yourname@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClass}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className={inputClass}
                  placeholder="How can we help you?"
                  rows="5"
                  {...register("text", { required: "Message is required" })}
                />
                {errors.text && (
                  <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">
                    {errors.text.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                {isSubmitSuccessful ? (
                  <p className="font-nav text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Message sent successfully!
                  </p>
                ) : (
                  <span className="text-xs text-[#687887] dark:text-[#8A96A3]">
                    We typically respond within one working day.
                  </span>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#C8A96B] text-[#10243A] font-nav text-sm font-semibold px-7 py-3 rounded-[8px] hover:bg-[#B59454] disabled:opacity-60 transition-all duration-[250ms] cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <IoArrowForward className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Full-Width Campus Location Map */}
        <div className="bg-white dark:bg-[#10243A] rounded-[12px] border border-[#E5E0D5] dark:border-[#1E354D] shadow-[0_6px_24px_rgba(16,36,58,0.06)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-[#C8A96B]">
                Campus Map
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#10243A] dark:text-white mt-0.5">
                Our Location — Sector-17, Dwarka
              </h2>
            </div>
            <LuxuryButton
              href="https://maps.google.com/?q=N.K.+Bagrodia+Global+School+Dwarka"
              target="_blank"
              variant="secondary"
              className="py-2 px-4 text-xs"
            >
              Get Directions
              <IoArrowForward className="w-3.5 h-3.5" />
            </LuxuryButton>
          </div>

          <div className="rounded-[10px] overflow-hidden border border-[#E5E0D5] dark:border-[#1E354D]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.2320778619214!2d77.02746157477036!3d28.59281377568638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1aba40000001%3A0x7951c900e92031af!2sN.K.%20Bagrodia%20Global%20School!5e0!3m2!1sen!2sin!4v1731646783485!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              title="N.K. Bagrodia Global School Location Map"
              className="w-full h-[340px]"
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ContactUsPage;
