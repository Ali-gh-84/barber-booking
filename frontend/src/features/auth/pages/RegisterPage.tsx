import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";

const registerSchema = z
  .object({
    fullName: z.string().min(3, "نام و نام خانوادگی حداقل ۳ کاراکتر باشد"),
    email: z.string().email("ایمیل معتبر وارد کنید"),
    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
    confirmPassword: z.string().min(1, "تکرار رمز عبور را وارد کنید"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزهای عبور یکسان نیستند",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    // اتصال به API در مرحله بعد انجام می‌شود.
    console.log("Register form:", data);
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
          {...register("fullName")}
          error={errors.fullName?.message}
        />

        <AuthInput
          label="آدرس ایمیل"
          type="email"
          placeholder="example@email.com"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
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