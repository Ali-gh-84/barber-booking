
import type { Service } from "../types/booking.types";

interface Props {
  services: Service[];
  selectedId: number | null;
  onSelect: (service: Service) => void;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price) + " تومان";

export default function ServiceSelector({
  services,
  selectedId,
  onSelect,
}: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-white">
        ۱. انتخاب سرویس
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service)}
            className={`rounded-xl border p-4 text-right transition ${
              selectedId === service.id
                ? "border-amber-500 bg-amber-500/10"
                : "border-white/10 bg-white/5 hover:border-amber-500/50"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="font-bold text-white">
                {service.name}
              </span>

              <span className="text-sm font-semibold text-amber-400">
                {formatPrice(service.price)}
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-400">
              {service.description}
            </p>

            <p className="mt-3 text-xs text-gray-500">
              مدت زمان: {service.duration} دقیقه
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}
