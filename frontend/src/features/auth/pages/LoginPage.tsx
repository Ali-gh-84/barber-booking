import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

const loginSchema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(1, "رمز عبور را وارد کنید"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    // اتصال به API در مرحله بعد انجام می‌شود.
    console.log("Login form:", data);
  };

  return (
    <AuthLayout
      title="خوش برگشتی!"
      subtitle="برای ورود به حساب کاربری خود اطلاعاتت رو وارد کن."
      footerText="هنوز حساب کاربری نداری؟"
      footerLinkText="ثبت‌نام کن"
      footerLink="/register"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <AuthInput
          label="آدرس ایمیل"
          type="email"
          placeholder="example@email.com"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-300">
              رمز عبور
            </label>

            <button
              type="button"
              className="text-xs text-[#d6b36a] transition hover:text-[#f0d18e]"
            >
              فراموشی رمز عبور؟
            </button>
          </div>

          <AuthInput
            label=""
            type="password"
            placeholder="رمز عبور خود را وارد کنید"
            autoComplete="current-password"
            {...register("password")}
            error={errors.password?.message}
          />
        </div>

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