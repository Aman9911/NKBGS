"use client";
import AdminAuthShell, {
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SUBMIT_BUTTON_CLASS,
} from "@/app/components/AdminAuthShell";
import { startRouteProgress } from "@/app/components/client/RouteProgress";
import { SkeletonBlock } from "@/app/components/ui/Skeleton";
import authService from "@/appwrite/auth";
import {
  ArrowRightIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ResetPassword = () => {
  const searchParams = useSearchParams();
  const userId = searchParams.get("userId");
  const secret = searchParams.get("secret");
  const [isDisabled, setIsDisabled] = useState(false);
  const [tokenValid, setTokenValid] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
  const userPassword = watch("password");

  useEffect(() => {
    if (userId === null || secret === null) return;
    setTokenValid(true);
  }, [userId, secret]);

  const handleResetPassword = async (data) => {
    if (!data.password) {
      toast.error("Please fill password", { position: "top-right" });
      return;
    }
    setIsDisabled(true);
    try {
      const response = await authService.resetPassword(
        userId,
        secret,
        data.password
      );
      if (response) {
        toast.success("Password change successfully", {
          position: "top-right",
        });
      } else {
        toast.error("Sorry, change password after some time", {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error("An error occurred during password reset", {
        position: "top-right",
      });
    } finally {
      setIsDisabled(false);
    }
    startRouteProgress();
    router.push("/admin/login");
    reset();
  };

  if (tokenValid === false) {
    return (
      <AdminAuthShell
        asideTitle="Set a New Password"
        asideDescription="Verifying your secure password recovery link."
        eyebrow="Account Security"
        title="Verifying reset link"
        subtitle="Please wait while we validate your recovery credentials."
        backHref="/admin/login"
        backLabel="Back to Admin Login"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-28" />
            <SkeletonBlock className="h-10 w-full rounded-[8px]" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-32" />
            <SkeletonBlock className="h-10 w-full rounded-[8px]" />
          </div>
          <SkeletonBlock className="h-11 w-full rounded-[8px]" />
        </div>
      </AdminAuthShell>
    );
  }

  return (
    <AdminAuthShell
      asideTitle="Set a New Password"
      asideDescription="Create a strong password with at least 8 characters, mixing uppercase, lowercase, and numbers."
      eyebrow="Account Security"
      title="Reset your password"
      subtitle="Enter and confirm your new administrator password below."
      backHref="/admin/login"
      backLabel="Back to Admin Login"
    >
      <form
        className="space-y-5"
        onSubmit={handleSubmit(handleResetPassword)}
      >
        <div>
          <label htmlFor="password" className={`${ADMIN_LABEL_CLASS} mb-2`}>
            New Password
          </label>
          <div className="relative">
            <LockClosedIcon className="w-4 h-4 text-[#8A96A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a strong password"
              {...register("password", {
                required: "Please enter password",
                pattern: {
                  value:
                    /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm,
                  message:
                    "• At least 8 characters\n• Must contain 1 uppercase, 1 lowercase, and 1 number",
                },
              })}
              className={ADMIN_INPUT_CLASS}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeSlashIcon className="w-4 h-4" />
              ) : (
                <EyeIcon className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium whitespace-pre-line leading-relaxed">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className={`${ADMIN_LABEL_CLASS} mb-2`}
          >
            Confirm Password
          </label>
          <div className="relative">
            <LockClosedIcon className="w-4 h-4 text-[#8A96A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              {...register("confirmPassword", {
                required: "Confirm Password is required",
                validate: (value) =>
                  value === userPassword || "Passwords do not match",
              })}
              className={ADMIN_INPUT_CLASS}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((prev) => !prev)}
              aria-label={
                showConfirm ? "Hide confirm password" : "Show confirm password"
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8A96A3] hover:text-[#10243A] dark:hover:text-[#C8A96B] transition-colors cursor-pointer"
            >
              {showConfirm ? (
                <EyeSlashIcon className="w-4 h-4" />
              ) : (
                <EyeIcon className="w-4 h-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isDisabled}
            className={ADMIN_SUBMIT_BUTTON_CLASS}
          >
            <span>
              {isDisabled ? "Updating password..." : "Update Password"}
            </span>
            {!isDisabled && <ArrowRightIcon className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </AdminAuthShell>
  );
};

export default ResetPassword;
