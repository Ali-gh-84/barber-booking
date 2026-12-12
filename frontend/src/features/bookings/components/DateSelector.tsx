
interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function DateSelector({
  value,
  onChange,
}: Props) {
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-white">
        ۳. انتخاب تاریخ
      </h2>

      <input
        type="date"
        min={minDate}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-white/10 bg-[#202020] p-4 text-white outline-none focus:border-amber-500"
      />
    </section>
  );
}
