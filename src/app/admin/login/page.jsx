"use client";
import AdminAuthShell, {
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SUBMIT_BUTTON_CLASS,
} from "@/app/components/AdminAuthShell";
import { startRouteProgress } from "@/app/components/client/RouteProgress";
import authService from "@/appwrite/auth";
import { login as authLogin } from "@/store/authSlice";
import {
  ArrowRightIcon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";

const getSafeRedirectTarget = () => {
  if (typeof window === "undefined") return "/admin/dashboard/modal";
  const nextParam = new URLSearchParams(window.location.search).get("next");
  if (
    nextParam &&
    nextParam.startsWith("/admin/dashboard") &&
    !nextParam.startsWith("//")
  ) {
    return nextParam;
  }
  return "/admin/dashboard/modal";
};

const Admin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const [isDisabled, setIsDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    const restoreSessionIfValid = async () => {
      const existingUser = await authService.getAccountSilently();
      if (!active || !existingUser) return;
      try {
        setIsDisabled(true);
        await authService.refreshJWT();
        if (!active) return;
        dispatch(authLogin(existingUser));
        startRouteProgress();
        router.replace(getSafeRedirectTarget());
      } catch {
        if (active) setIsDisabled(false);
      }
    };
    restoreSessionIfValid();
    return () => {
      active = false;
    };
  }, [dispatch, router]);

  const handleForm = async (data) => {
    setIsDisabled(true);
    try {
      const session = await authService.login(data);
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) dispatch(authLogin(userData));
        toast.success("Login successfully", { position: "top-right" });
        startRouteProgress();
        router.replace(getSafeRedirectTarget());
      }
    } catch (e) {
      setIsDisabled(false);
      toast.error("Please enter right details", { position: "top-right" });
    }
  };

  return (
    <AdminAuthShell
      eyebrow="Welcome Back"
      title="Sign in to your account"
      subtitle="Enter your registered administrator email and password."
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

        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <label htmlFor="password" className={ADMIN_LABEL_CLASS}>
              Password
            </label>
            <Link
              href="/admin/forgot_password"
              className="font-nav text-xs font-semibold text-[#B59454] dark:text-[#C8A96B] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <LockClosedIcon className="w-4 h-4 text-[#8A96A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Please enter your password",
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
          {errors?.password?.message && (
            <p className="text-red-600 dark:text-red-400 text-xs mt-1.5 font-medium whitespace-pre-line leading-relaxed">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isDisabled}
            className={ADMIN_SUBMIT_BUTTON_CLASS}
          >
            <span>{isDisabled ? "Signing in..." : "Log in to Dashboard"}</span>
            {!isDisabled && <ArrowRightIcon className="w-4 h-4" />}
          </button>
        </div>
      </form>
    </AdminAuthShell>
  );
};

export default Admin;
