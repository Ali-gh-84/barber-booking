export type UserRole = "customer" | "barber" | "admin";

export interface User {
  id: number;
  full_name: string;
  phone: string;
  role: UserRole;
  created_at: string;
}

export interface LoginPayload {
  phone: string;
  password: string;
}

export interface RegisterPayload {
  full_name: string;
  phone: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
