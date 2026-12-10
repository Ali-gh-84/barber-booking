
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

const loginSchema = z.object({
  phone: z.string().min(10, "شماره موبایل معتبر وارد کنید"),
  password: z.string().min(1, "رمز عبور را وارد کنید"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

type LoginPayload = {
  phone: string;
  password: string;
};

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const onSubmit = async (data: LoginFormValues) => {
    setServerError("");

    try {
      await login({
        phone: data.phone,
        password: data.password,
      });

      navigate(from , { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setServerError(
          error.response?.data?.detail || "شماره موبایل یا رمز عبور اشتباه است."
        );
      } else {
        setServerError("خطایی رخ داد. دوباره تلاش کنید.");
      }
    }
  };

  return (
    <AuthLayout
      title="خوش برگشتی!"
      subtitle="برای ورود به حساب کاربری شماره موبایل و رمز عبورت رو وارد کن."
      footerText="هنوز حساب کاربری نداری؟"
      footerLinkText="ثبت‌نام کن"
      footerLink="/register"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          label="شماره موبایل"
          type="tel"
          placeholder="09123456789"
          autoComplete="tel"
          inputMode="tel"
          {...register("phone")}
          error={errors.phone?.message}
        />

        <AuthInput
          label="رمز عبور"
          type="password"
          placeholder="رمز عبور خود را وارد کنید"
          autoComplete="current-password"
          {...register("password")}
          error={errors.password?.message}
        />

        {serverError && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {serverError}
          </div>
          )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#c6a15b] px-5 py-4 font-bold text-[#17130b] transition hover:bg-[#dfbd78] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "در حال ورود..." : "ورود به حساب"}
          {!isSubmitting && <ArrowLeft size={18} />}
        </button>
      </form>
    </AuthLayout>
  );
}