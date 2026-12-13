import { api } from "../lib/axios";
import type { ApiResponse } from "../types/api.types";
import type { RegisterInput, LoginInput, User } from "../types/auth.types";

export const registerUser = async (data: RegisterInput) => {
  const response = await api.post<ApiResponse<User>>("/auth/register", data);
  return response.data;
};

export const loginUser = async (data: LoginInput) => {
  const response = await api.post<ApiResponse<User>>("/auth/login", data);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get<ApiResponse<User>>("/auth/me");
  return response.data;
};

export const logoutUser = async () => {
  await api.post("/auth/logout");
};
