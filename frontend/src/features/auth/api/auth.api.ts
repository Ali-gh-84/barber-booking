
import api from "../../../lib/axios";

import type {
  LoginPayload,
  RegisterPayload,
  TokenResponse,
  User,
} from "../types/auth.types";

export const authApi = {
  register: async (payload: RegisterPayload): Promise<User> => {
    const { data } = await api.post<User>("/auth/register", payload);
    return data;
  },

  login: async (payload: LoginPayload): Promise<TokenResponse> => {
    const { data } = await api.post<TokenResponse>("/auth/login", payload);
    return data;
  },

  me: async (): Promise<User> => {
    const { data } = await api.get<User>("/auth/me");
    return data;
  },
};
