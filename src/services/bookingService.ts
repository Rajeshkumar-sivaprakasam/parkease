import api from "./authService";
import type { Booking, ApiResponse, RefundCalculation } from "../types";
import { mockBookings } from "./mockData";

const USE_MOCK_DATA = true;
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getBookings = async (): Promise<ApiResponse<Booking[]>> => {
  if (USE_MOCK_DATA) {
    await delay(500);
    return {
      success: true,
      data: mockBookings,
      message: "Bookings fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<Booking[]>>("/bookings");
  return response.data;
};

export const getBookingById = async (
  id: string
): Promise<ApiResponse<Booking>> => {
  if (USE_MOCK_DATA) {
    await delay(300);
    const booking = mockBookings.find((b) => b.id === id);
    if (!booking) throw new Error("Booking not found");
    return {
      success: true,
      data: booking,
      message: "Booking fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<Booking>>(`/bookings/${id}`);
  return response.data;
};

export const createBooking = async (
  bookingData: Partial<Booking>
): Promise<ApiResponse<Booking>> => {
  if (USE_MOCK_DATA) {
    await delay(800);
    const newBooking: Booking = {
      id: `booking-${Date.now()}`,
      userId: "1",
      slotId: bookingData.slotId || "",
      slotNumber: bookingData.slotNumber || "",
      location: bookingData.location || "",
      startTime: bookingData.startTime || new Date().toISOString(),
      endTime: bookingData.endTime || new Date().toISOString(),
      totalAmount: bookingData.totalAmount || 0,
      status: "active",
      isRefundable: true,
      createdAt: new Date().toISOString(),
    };
    return {
      success: true,
      data: newBooking,
      message: "Booking created successfully",
    };
  }

  const response = await api.post<ApiResponse<Booking>>(
    "/bookings",
    bookingData
  );
  return response.data;
};

export const cancelBooking = async (
  bookingId: string,
  reason: string
): Promise<ApiResponse<Booking>> => {
  if (USE_MOCK_DATA) {
    await delay(1000);
    const booking = mockBookings.find((b) => b.id === bookingId);
    if (!booking) throw new Error("Booking not found");

    const refundCalc = calculateRefundLocally(booking);
    if (!refundCalc.canCancel) {
      throw new Error("Cannot cancel booking within 2 hours of start time");
    }

    const cancelledBooking: Booking = {
      ...booking,
      status: "cancelled",
      cancellation: {
        reason,
        timestamp: new Date().toISOString(),
        refundAmount: refundCalc.refundAmount,
        refundStatus: "processed",
        refundTransactionId: `TXN-${Date.now()}`,
      },
    };

    return {
      success: true,
      data: cancelledBooking,
      message: "Booking cancelled successfully",
    };
  }

  const response = await api.post<ApiResponse<Booking>>(
    `/bookings/${bookingId}/cancel`,
    {
      reason,
    }
  );
  return response.data;
};

export const calculateRefund = async (
  bookingId: string
): Promise<ApiResponse<RefundCalculation>> => {
  if (USE_MOCK_DATA) {
    await delay(300);
    const booking = mockBookings.find((b) => b.id === bookingId);
    if (!booking) throw new Error("Booking not found");

    return {
      success: true,
      data: calculateRefundLocally(booking),
      message: "Refund calculated successfully",
    };
  }

  const response = await api.get<ApiResponse<RefundCalculation>>(
    `/bookings/${bookingId}/refund-calculation`
  );
  return response.data;
};

// Client-side refund calculation (for preview before API call)
export const calculateRefundLocally = (booking: Booking): RefundCalculation => {
  const now = new Date();
  const startTime = new Date(booking.startTime);
  const hoursUntilStart =
    (startTime.getTime() - now.getTime()) / (1000 * 60 * 60);

  let refundPercentage = 0;
  let canCancel = true;
  let message = "";

  if (hoursUntilStart < 2) {
    canCancel = false;
    message = "Cannot cancel within 2 hours of booking start time";
  } else if (hoursUntilStart >= 24) {
    refundPercentage = 100;
    message = "Full refund (100%) - More than 24 hours before start time";
  } else if (hoursUntilStart >= 2 && hoursUntilStart < 24) {
    refundPercentage = 50;
    message = "Partial refund (50%) - Between 2-24 hours before start time";
  }

  const refundAmount = (booking.totalAmount * refundPercentage) / 100;

  return {
    originalAmount: booking.totalAmount,
    refundPercentage,
    refundAmount,
    canCancel,
    hoursUntilStart: Math.round(hoursUntilStart * 10) / 10,
    message,
  };
};
