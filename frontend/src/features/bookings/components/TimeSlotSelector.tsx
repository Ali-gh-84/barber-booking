
interface Props {
  slots: string[];
  selectedTime: string | null;
  onSelect: (time: string) => void;
  disabled?: boolean;
}

export default function TimeSlotSelector({
  slots,
  selectedTime,
  onSelect,
  disabled = false,
}: Props) {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-white">
        ۴. انتخاب ساعت
      </h2>

      {disabled ? (
        <p className="text-sm text-gray-400">
          ابتدا سرویس، آرایشگر و تاریخ را انتخاب کنید.
        </p>
      ) : slots.length === 0 ? (
        <p className="text-sm text-gray-400">
          برای این روز ساعت کاری قابل استفاده‌ای پیدا نشد.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => onSelect(slot)}
              className={`rounded-lg border p-3 text-sm transition ${
                selectedTime === slot
                  ? "border-amber-500 bg-amber-500 text-black"
                  : "border-white/10 bg-white/5 text-white hover:border-amber-500"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
