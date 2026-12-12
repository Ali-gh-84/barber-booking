
export interface Service {
  id: number;
  user_id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
  is_active: boolean;
}

export interface Barber {
  id: number;
  user_id: number;
  bio: string;
  is_active: boolean;
  full_name: string;
}

export interface WorkingHour {
  id: number;
  barber_id: number;
  day_of_week: number;
  start_time: string;
  end_time: string;
}

export interface BookingCreatePayload {
  barber_id: number;
  service_id: number;
  start_at: string;
}
