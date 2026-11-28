"use client";
import AdminAuthShell, {
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SUBMIT_BUTTON_CLASS,
} from "@/app/components/AdminAuthShell";
import authService from "@/appwrite/auth";
import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [isDisabled, setIsDisabled] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleForm = async (data) => {
    if (!data.email) return;
    setIsDisabled(true);
    try {
      const response = await authService.sendRecoveryEmail(data.email);
      if (response) {
        toast.success("Recovery email sent", { position: "top-right" });
      } else {
        toast.error("Email not found", { position: "top-right" });
      }
      reset();
    } catch {
      toast.error("Unable to send recovery email. Please try again.", {
        position: "top-right",
      });
    } finally {
      setIsDisabled(false);
    }
  };

  return (
    <AdminAuthShell
      asideTitle="Account Recovery"
      asideDescription="Enter the email address associated with your NKBGS administrator account to receive a secure password reset link."
      eyebrow="Password Recovery"
      title="Forgot your password?"
      subtitle="We will send recovery instructions directly to your registered email."
      backHref="/admin/login"
      backLabel="Back to Admin Login"
    >
      <form className="space-y-5" onSubmit={handleSubmit(handleForm)}>
        <div>
          <label htmlFor="email" className={`${ADMIN_LABEL_CLASS} mb-2`}>
            Email Address
          </label>
          <div className="relative">
            <EnvelopeIcon className="w-4 h-4 text-[#8A96A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="admin@nkbgs.edu.in"
              {...register("email", {
                required: "Please enter your email address",
                pattern: {
                  value: /\b[\w\.-]+@[\w\.-]+\.\w{2,4}\b/gi,
                  message: "Please enter a valid email address",
                },
              })}
              className={ADMIN_INPUT_CLASS}
            />
          </div>
          {errors.email && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={isDisabled}
            className={ADMIN_SUBMIT_BUTTON_CLASS}
          >
            <span>
              {isDisabled ? "Sending recovery link..." : "Send Reset Link"}
            </span>
            {!isDisabled && <ArrowRightIcon className="w-4 h-4" />}
          </button>
        </div>

        <div className="pt-4 border-t border-[#E5E0D5] dark:border-[#1E354D] text-center">
          <p className="text-sm text-[#687887] dark:text-[#CBD5E1]">
            Remember your password?{" "}
            <Link
              href="/admin/login"
              className="font-nav font-semibold text-[#10243A] dark:text-[#C8A96B] hover:text-[#B59454] hover:underline"
            >
              Login here
            </Link>
          </p>
        </div>
      </form>
    </AdminAuthShell>
  );
};

export default ForgotPassword;
