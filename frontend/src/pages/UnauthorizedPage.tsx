
import { Link } from "react-router-dom";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <main
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#10100f] px-4 text-white"
    >
      <div className="max-w-md text-center">
        <ShieldAlert className="mx-auto mb-6 text-[#c6a15b]" size={64} />

        <h1 className="mb-3 text-3xl font-black">
          دسترسی غیرمجاز!
        </h1>

        <p className="mb-8 leading-8 text-gray-400">
          شما اجازه دسترسی به این صفحه را ندارید.
        </p>

        <Link
          to="/"
          className="inline-flex rounded-xl bg-[#c6a15b] px-6 py-3 font-bold text-black transition hover:bg-[#dfbd78]"
        >
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </main>
  );
}
