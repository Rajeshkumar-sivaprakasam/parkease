import api from "./authService";
import type { BookingAnalytics, ApiResponse } from "../types";

export const getAnalytics = async (): Promise<
  ApiResponse<BookingAnalytics>
> => {
  const response = await api.get<ApiResponse<BookingAnalytics>>("/analytics");
  return response.data;
};

export const getBookingTrends = async (
  startDate: string,
  endDate: string
): Promise<ApiResponse<any>> => {
  const response = await api.get<ApiResponse<any>>(
    `/analytics/trends?start=${startDate}&end=${endDate}`
  );
  return response.data;
};
