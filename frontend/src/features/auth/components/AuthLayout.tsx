import { Link } from "react-router-dom";
import { Scissors, ArrowRight } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkText: string;
  footerLink: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  footerText,
  footerLinkText,
  footerLink,
}: AuthLayoutProps) {
  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#10100f] px-4 py-10 text-white"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#c6a15b]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#c6a15b]/10 blur-[120px]" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-[#d6b36a]"
        >
          <ArrowRight size={17} />
          بازگشت به صفحه اصلی
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#191918]/90 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">
          <Link to="/" className="mb-8 flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c6a15b] text-[#17130b]">
              <Scissors size={25} />
            </div>

            <span className="text-2xl font-black tracking-wide">
              BARBER<span className="text-[#d6b36a]">BOOK</span>
            </span>
          </Link>

          <div className="mb-8 text-center">
            <h1 className="mb-3 text-2xl font-black sm:text-3xl">
              {title}
            </h1>
            <p className="text-sm leading-7 text-gray-400">{subtitle}</p>
          </div>

          {children}

          <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-gray-400">
            {footerText}{" "}
            <Link
              to={footerLink}
              className="font-bold text-[#d6b36a] transition hover:text-[#f0d18e]"
            >
              {footerLinkText}
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} BarberBook — تمام حقوق محفوظ است.
        </p>
      </div>
    </main>
  );
}