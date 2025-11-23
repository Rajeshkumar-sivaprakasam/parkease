// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleDetails: {
    plateNumber: string;
    model: string;
    color: string;
  };
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Parking Slot Types
export interface ParkingSlot {
  id: string;
  slotNumber: string;
  location: string;
  floor: number;
  status: "available" | "booked" | "reserved" | "maintenance";
  pricePerHour: number;
  features: string[];
}

// Booking Types
export interface Booking {
  id: string;
  userId: string;
  slotId: string;
  slotNumber: string;
  location: string;
  startTime: string;
  endTime: string;
  totalAmount: number;
  status: "active" | "completed" | "cancelled";
  isRefundable: boolean;
  cancellation?: {
    reason: string;
    timestamp: string;
    refundAmount: number;
    refundStatus: "pending" | "processed" | "failed";
    refundTransactionId?: string;
  };
  createdAt: string;
}

export interface BookingState {
  bookings: Booking[];
  currentBooking: Booking | null;
  isLoading: boolean;
  error: string | null;
}

// Cancellation Types
export interface CancellationRequest {
  bookingId: string;
  reason: string;
}

export interface RefundCalculation {
  originalAmount: number;
  refundPercentage: number;
  refundAmount: number;
  canCancel: boolean;
  hoursUntilStart: number;
  message: string;
}

// Analytics Types
export interface BookingAnalytics {
  totalBookings: number;
  activeBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  totalRevenue: number;
  totalRefunds: number;
  averageBookingDuration: number;
  bookingTrends: {
    date: string;
    count: number;
  }[];
  refundTrends: {
    date: string;
    amount: number;
  }[];
  statusDistribution: {
    status: string;
    count: number;
    percentage: number;
  }[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

// UI State Types
export interface UIState {
  theme: "light" | "dark";
  sidebarOpen: boolean;
  modalOpen: boolean;
  toastMessage: string | null;
  toastType: "success" | "error" | "warning" | "info" | null;
}

// Notification Types
export interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  timestamp: string;
  read: boolean;
}
