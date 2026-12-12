
import { useMutation, useQuery } from "@tanstack/react-query";

import { bookingsApi } from "../api/bookings.api";
import type { BookingCreatePayload } from "../types/booking.types";

export const bookingKeys = {
  all: ["bookings"] as const,
  services: () => [...bookingKeys.all, "services"] as const,
  barbers: () => [...bookingKeys.all, "barbers"] as const,
  workingHours: (barberId: number) =>
    [...bookingKeys.all, "working-hours", barberId] as const,
};

export const useServices = () => {
  return useQuery({
    queryKey: bookingKeys.services(),
    queryFn: bookingsApi.getServices,
  });
};

export const useBarbers = () => {
  return useQuery({
    queryKey: bookingKeys.barbers(),
    queryFn: bookingsApi.getBarbers,
  });
};

export const useWorkingHours = (barberId: number | null) => {
  return useQuery({
    queryKey: bookingKeys.workingHours(barberId ?? 0),
    queryFn: () => bookingsApi.getWorkingHours(barberId!),
    enabled: barberId !== null,
  });
};

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: (payload: BookingCreatePayload) =>
      bookingsApi.createBooking(payload),
  });
};
