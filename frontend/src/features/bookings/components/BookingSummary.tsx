
import type {
  Barber,
  Service,
} from "../types/booking.types";

interface Props {
  service: Service | null;
  barber: Barber | null;
  date: string;
  time: string | null;
  onSubmit: () => void;
  isSubmitting: boolean;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price) + " تومان";

export default function BookingSummary({
  service,
  barber,
  date,
  time,
  onSubmit,
  isSubmitting,
}: Props) {
  const canSubmit = Boolean(service && barber && date && time);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h2 className="mb-5 text-lg font-bold text-white">
        خلاصه رزرو
      </h2>

      <div className="space-y-4 text-sm">
        <SummaryRow
          label="سرویس"
          value={service?.name ?? "انتخاب نشده"}
        />

        <SummaryRow
          label="آرایشگر"
          value={barber?.full_name ?? "انتخاب نشده"}
        />

        <SummaryRow
          label="تاریخ"
          value={date || "انتخاب نشده"}
        />

        <SummaryRow
          label="ساعت"
          value={time ?? "انتخاب نشده"}
        />

        <div className="border-t border-white/10 pt-4">
          <div className="flex justify-between gap-3">
            <span className="text-gray-400">مبلغ نهایی</span>

            <strong className="text-lg text-amber-400">
              {service ? formatPrice(service.price) : "—"}
            </strong>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={!canSubmit || isSubmitting}
        onClick={onSubmit}
        className="mt-6 w-full rounded-xl bg-amber-500 px-4 py-3 font-bold text-black transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isSubmitting ? "در حال ثبت رزرو..." : "تأیید و ثبت رزرو"}
      </button>
    </section>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-gray-400">{label}</span>
      <span className="text-left text-white">{value}</span>
    </div>
  );
}
