
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>

      <p className="text-slate-500">
        صفحه موردنظر پیدا نشد.
      </p>

      <Link to="/" className="text-indigo-600 hover:underline">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}

export default NotFoundPage;
