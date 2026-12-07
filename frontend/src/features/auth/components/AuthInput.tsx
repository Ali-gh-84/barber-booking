import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { InputHTMLAttributes } from "react";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function AuthInput({
  label,
  error,
  type = "text",
  ...props
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType =
    isPassword && showPassword ? "text" : type;

  return (
    <div className="space-y-2">
      {label && (
    <label className="block text-sm font-medium text-gray-300">
        {label}
    </label>
    )}

      <div
        className={`flex items-center rounded-xl border bg-[#111110] transition focus-within:border-[#c6a15b] ${
          error ? "border-red-500/70" : "border-white/10"
        }`}
      >
        <input
          {...props}
          type={inputType}
          dir="rtl"
          className="w-full bg-transparent px-4 py-3.5 text-sm text-white outline-none placeholder:text-gray-600"
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            className="px-4 text-gray-500 transition hover:text-[#d6b36a]"
            aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}