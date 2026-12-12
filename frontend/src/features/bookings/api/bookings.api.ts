
import api from "../../../lib/axios";

import type {
  Barber,
  BookingCreatePayload,
  Service,
  WorkingHour,
} from "../types/booking.types";

export const bookingsApi = {
  getServices: async (): Promise<Service[]> => {
    const { data } = await api.get<Service[]>("/services");
    return data;
  },

  getBarbers: async (): Promise<Barber[]> => {
    const { data } = await api.get<Barber[]>("/barbers");
    return data;
  },

  getWorkingHours: async (
    barberId: number
  ): Promise<WorkingHour[]> => {
    const { data } = await api.get<WorkingHour[]>(
      `/barbers/${barberId}/working-hours`
    );

    return data;
  },

  createBooking: async (
    payload: BookingCreatePayload
  ): Promise<unknown> => {
    const { data } = await api.post("/bookings/", payload);
    return data;
  },
};
