
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

const registerSchema = z
  .object({
    full_name: z.string().min(3, "نام و نام خانوادگی حداقل ۳ کاراکتر باشد"),
    phone: z.string().min(10, "شماره موبایل معتبر وارد کنید"),
    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
    confirmPassword: z.string().min(1, "تکرار رمز عبور را وارد کنید"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور یکسان نیستند",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

type RegisterPayload = {
  full_name: string;
  phone: string;
  password: string;
};

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const { register: registerUser } = useAuth();
const navigate = useNavigate();
const [serverError, setServerError] = useState("");

const onSubmit = async (data: RegisterFormValues) => {
  setServerError("");

  try {
    await registerUser({
      full_name: data.full_name,
      phone: data.phone,
      password: data.password,
    });

    navigate("/login", { replace: true });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      setServerError(
        error.response?.data?.detail || "ثبت‌نام انجام نشد. دوباره تلاش کنید."
      );
    } else {
      setServerError("خطایی رخ داد. دوباره تلاش کنید.");
    }
  }
};

  return (
    <AuthLayout
      title="به BarberBook خوش اومدی"
      subtitle="حساب کاربری بساز و اولین نوبتت رو رزرو کن."
      footerText="قبلاً ثبت‌نام کردی؟"
      footerLinkText="وارد شو"
      footerLink="/login"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <AuthInput
          label="نام و نام خانوادگی"
          placeholder="مثلاً علی محمدی"
          autoComplete="name"
          {...register("full_name")}
          error={errors.full_name?.message}
        />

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
          placeholder="حداقل ۸ کاراکتر"
          autoComplete="new-password"
          {...register("password")}
          error={errors.password?.message}
        />

        <AuthInput
          label="تکرار رمز عبور"
          type="password"
          placeholder="رمز عبور را دوباره وارد کنید"
          autoComplete="new-password"
          {...register("confirmPassword")}
          error={errors.confirmPassword?.message}
        />

        {serverError && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
            {serverError}
          </div>
          )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#c6a15b] px-5 py-4 font-bold text-[#17130b] transition hover:bg-[#dfbd78] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "در حال ثبت‌نام..." : "ساخت حساب کاربری"}
          {!isSubmitting && <ArrowLeft size={18} />}
        </button>
      </form>
    </AuthLayout>
  );
}