
import { useMemo, useState } from "react";
import axios from "axios";

import ServiceSelector from "../components/ServiceSelector";
import BarberSelector from "../components/BarberSelector";
import DateSelector from "../components/DateSelector";
import TimeSlotSelector from "../components/TimeSlotSelector";
import BookingSummary from "../components/BookingSummary";

import {
  useBarbers,
  useCreateBooking,
  useServices,
  useWorkingHours,
} from "../hooks/useBookingQueries";

import type {
  Barber,
  Service,
} from "../types/booking.types";

// تبدیل ساعت API مثل 16:09:56.909Z به دقیقه
function timeToMinutes(time: string): number | null {
  const match = time.match(/^(\d{2}):(\d{2})/);

  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
}

function formatTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

// تولید زمان‌های پیشنهادی با فاصله ۱۵ دقیقه
function generateTimeSlots(
  startTime: string,
  endTime: string,
  duration: number
): string[] {
  const start = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);

  if (start === null || end === null || duration <= 0) {
    return [];
  }

  const slots: string[] = [];
  const step = 15;

  for (
    let current = start;
    current + duration <= end;
    current += step
  ) {
    slots.push(formatTime(current));
  }

  return slots;
}

// تبدیل تاریخ و ساعت محلی به ISO UTC
function createStartAt(date: string, time: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);

  const localDate = new Date(
    year,
    month - 1,
    day,
    hours,
    minutes,
    0,
    0
  );

  return localDate.toISOString();
}

function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;

    if (typeof detail === "string") {
      return detail;
    }

    if (Array.isArray(detail)) {
      return detail
        .map((item) => item?.msg)
        .filter(Boolean)
        .join("، ");
    }

    if (error.response?.status === 409) {
      return "این زمان دیگر قابل رزرو نیست. لطفاً ساعت دیگری انتخاب کنید.";
    }

    return "ثبت رزرو با خطا مواجه شد. لطفاً دوباره تلاش کنید.";
  }

  return "خطای غیرمنتظره‌ای رخ داد.";
}

export default function BookingPage() {
  const [selectedService, setSelectedService] =
    useState<Service | null>(null);

  const [selectedBarber, setSelectedBarber] =
    useState<Barber | null>(null);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const [successMessage, setSuccessMessage] = useState("");

  const servicesQuery = useServices();
  const barbersQuery = useBarbers();

  const workingHoursQuery = useWorkingHours(
    selectedBarber?.id ?? null
  );

  const createBookingMutation = useCreateBooking();

  const activeServices = useMemo(
    () => (servicesQuery.data ?? []).filter((item) => item.is_active),
    [servicesQuery.data]
  );

  const activeBarbers = useMemo(
    () => (barbersQuery.data ?? []).filter((item) => item.is_active),
    [barbersQuery.data]
  );

  const availableSlots = useMemo(() => {
    if (
      !selectedService ||
      !selectedBarber ||
      !selectedDate ||
      !workingHoursQuery.data
    ) {
      return [];
    }

    // JavaScript: Sunday = 0
    // Backend فرض ما: Monday = 0 تا Sunday = 6
    const [year, month, day] = selectedDate.split("-").map(Number);
    const selectedDay = new Date(year, month - 1, day);
    const dayOfWeek = (selectedDay.getDay() + 6) % 7;

    const workingHours = workingHoursQuery.data.filter(
      (item) => item.day_of_week === dayOfWeek
    );

    return workingHours.flatMap((item) =>
      generateTimeSlots(
        item.start_time,
        item.end_time,
        selectedService.duration
      )
    );
  }, [
    selectedService,
    selectedBarber,
    selectedDate,
    workingHoursQuery.data,
  ]);

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service);
    setSelectedTime(null);
    setSuccessMessage("");
  };

  const handleBarberSelect = (barber: Barber) => {
    setSelectedBarber(barber);
    setSelectedTime(null);
    setSuccessMessage("");
  };

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime(null);
    setSuccessMessage("");
  };

  const handleBooking = async () => {
    if (
      !selectedService ||
      !selectedBarber ||
      !selectedDate ||
      !selectedTime
    ) {
      return;
    }

    setSuccessMessage("");

    try {
      await createBookingMutation.mutateAsync({
        barber_id: selectedBarber.id,
        service_id: selectedService.id,
        start_at: createStartAt(selectedDate, selectedTime),
      });

      setSuccessMessage("رزرو شما با موفقیت ثبت شد.");

      // جلوگیری از ثبت مجدد همان انتخاب
      setSelectedTime(null);
    } catch {
      // خطا در پایین صفحه نمایش داده می‌شود.
    }
  };

  const isInitialLoading =
    servicesQuery.isLoading || barbersQuery.isLoading;

  const initialError =
    servicesQuery.error || barbersQuery.error;

  if (isInitialLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#111111] text-white"
      >
        در حال دریافت اطلاعات...
      </main>
    );
  }

  if (initialError) {
    return (
      <main
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#111111] p-6 text-center text-red-400"
      >
        دریافت اطلاعات اولیه با خطا مواجه شد.
        لطفاً صفحه را دوباره بارگذاری کنید.
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#111111] px-4 py-10 text-white sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <p className="mb-2 text-sm text-amber-500">
            BARBER BOOKING
          </p>

          <h1 className="text-3xl font-bold">
            رزرو نوبت
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            سرویس و آرایشگر موردنظرت رو انتخاب کن و نوبتت رو ثبت کن.
          </p>
        </header>

        {successMessage && (
          <div className="mb-6 rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-green-400">
            {successMessage}
          </div>
        )}

        {createBookingMutation.isError && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-400">
            {getApiErrorMessage(createBookingMutation.error)}
          </div>
        )}

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-10">
            <ServiceSelector
              services={activeServices}
              selectedId={selectedService?.id ?? null}
              onSelect={handleServiceSelect}
            />

            <BarberSelector
              barbers={activeBarbers}
              selectedId={selectedBarber?.id ?? null}
              onSelect={handleBarberSelect}
            />

            <DateSelector
              value={selectedDate}
              onChange={handleDateChange}
            />

            {selectedBarber && workingHoursQuery.isLoading && (
              <p className="text-sm text-gray-400">
                در حال دریافت ساعات کاری آرایشگر...
              </p>
            )}

            {selectedBarber && workingHoursQuery.isError && (
              <p className="text-sm text-red-400">
                دریافت ساعات کاری با خطا مواجه شد.
              </p>
            )}

            <TimeSlotSelector
              slots={availableSlots}
              selectedTime={selectedTime}
              onSelect={(time) => {
                setSelectedTime(time);
                setSuccessMessage("");
              }}
              disabled={
                !selectedService ||
                !selectedBarber ||
                !selectedDate ||
                workingHoursQuery.isLoading ||
                workingHoursQuery.isError
              }
            />

            <p className="text-xs leading-6 text-gray-500">
              ساعت‌های نمایش‌داده‌شده بر اساس ساعات کاری تولید شده‌اند
              و آزاد بودن آن‌ها تضمین‌شده نیست. وضعیت نهایی هنگام ثبت
              رزرو توسط سرور بررسی می‌شود.
            </p>
          </div>

          <aside className="lg:sticky lg:top-8">
            <BookingSummary
              service={selectedService}
              barber={selectedBarber}
              date={selectedDate}
              time={selectedTime}
              onSubmit={handleBooking}
              isSubmitting={createBookingMutation.isPending}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
