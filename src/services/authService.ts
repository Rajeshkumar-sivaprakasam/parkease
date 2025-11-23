import axios from "axios";
import type { User, ApiResponse } from "../types";
import { mockUser, mockLoginResponse } from "./mockData";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK === "true" || true; // Default to mock for demo

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper to simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const login = async (credentials: {
  email: string;
  password: string;
}): Promise<ApiResponse<User>> => {
  if (USE_MOCK_DATA) {
    await delay(800);
    localStorage.setItem("token", mockLoginResponse.token);
    return {
      success: true,
      data: mockLoginResponse.data,
      message: mockLoginResponse.message,
    };
  }

  const response = await api.post<ApiResponse<User>>(
    "/auth/login",
    credentials
  );
  if (response.data.success && response.data.data) {
    // Store token (assuming it comes in response)
    const token = (response.data as any).token;
    if (token) {
      localStorage.setItem("token", token);
    }
  }
  return response.data;
};

export const logout = async (): Promise<void> => {
  localStorage.removeItem("token");
  if (!USE_MOCK_DATA) {
    await api.post("/auth/logout");
  }
};

export const updateProfile = async (
  userData: Partial<User>
): Promise<ApiResponse<User>> => {
  if (USE_MOCK_DATA) {
    await delay(500);
    const updatedUser = { ...mockUser, ...userData };
    return {
      success: true,
      data: updatedUser,
      message: "Profile updated successfully",
    };
  }

  const response = await api.put<ApiResponse<User>>("/auth/profile", userData);
  return response.data;
};

export const getCurrentUser = async (): Promise<ApiResponse<User>> => {
  if (USE_MOCK_DATA) {
    await delay(300);
    return {
      success: true,
      data: mockUser,
      message: "User fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<User>>("/auth/me");
  return response.data;
};

export default api;
