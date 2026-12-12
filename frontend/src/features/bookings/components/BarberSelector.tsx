
import type { Barber } from "../types/booking.types";

interface Props {
  barbers: Barber[];
  selectedId: number | null;
  onSelect: (barber: Barber) => void;
}

export default function BarberSelector({
  barbers,
  selectedId,
  onSelect,
}: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-white">
        ۲. انتخاب آرایشگر
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {barbers.map((barber) => (
          <button
            key={barber.id}
            type="button"
            onClick={() => onSelect(barber)}
            className={`rounded-xl border p-4 text-right transition ${
              selectedId === barber.id
                ? "border-amber-500 bg-amber-500/10"
                : "border-white/10 bg-white/5 hover:border-amber-500/50"
            }`}
          >
            <h3 className="font-bold text-white">
              {barber.full_name}
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              {barber.bio || "آرایشگر حرفه‌ای"}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
