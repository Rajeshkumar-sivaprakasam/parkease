import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { BookingState, Booking, CancellationRequest } from "../../types";
import * as bookingService from "../../services/bookingService";

const initialState: BookingState = {
  bookings: [],
  currentBooking: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const fetchBookings = createAsyncThunk(
  "bookings/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await bookingService.getBookings();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch bookings"
      );
    }
  }
);

export const createBooking = createAsyncThunk(
  "bookings/create",
  async (bookingData: Partial<Booking>, { rejectWithValue }) => {
    try {
      const response = await bookingService.createBooking(bookingData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create booking"
      );
    }
  }
);

export const cancelBooking = createAsyncThunk(
  "bookings/cancel",
  async (cancellationData: CancellationRequest, { rejectWithValue }) => {
    try {
      const response = await bookingService.cancelBooking(
        cancellationData.bookingId,
        cancellationData.reason
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to cancel booking"
      );
    }
  }
);

export const calculateRefund = createAsyncThunk(
  "bookings/calculateRefund",
  async (bookingId: string, { rejectWithValue }) => {
    try {
      const response = await bookingService.calculateRefund(bookingId);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to calculate refund"
      );
    }
  }
);

const bookingSlice = createSlice({
  name: "bookings",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentBooking: (state, action: PayloadAction<Booking | null>) => {
      state.currentBooking = action.payload;
    },
    updateBookingStatus: (
      state,
      action: PayloadAction<{ id: string; status: Booking["status"] }>
    ) => {
      const booking = state.bookings.find((b) => b.id === action.payload.id);
      if (booking) {
        booking.status = action.payload.status;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Bookings
      .addCase(fetchBookings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        fetchBookings.fulfilled,
        (state, action: PayloadAction<Booking[]>) => {
          state.isLoading = false;
          state.bookings = action.payload;
          state.error = null;
        }
      )
      .addCase(fetchBookings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        createBooking.fulfilled,
        (state, action: PayloadAction<Booking>) => {
          state.isLoading = false;
          state.bookings.unshift(action.payload);
          state.currentBooking = action.payload;
          state.error = null;
        }
      )
      .addCase(createBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Cancel Booking
      .addCase(cancelBooking.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        cancelBooking.fulfilled,
        (state, action: PayloadAction<Booking>) => {
          state.isLoading = false;
          const index = state.bookings.findIndex(
            (b) => b.id === action.payload.id
          );
          if (index !== -1) {
            state.bookings[index] = action.payload;
          }
          state.error = null;
        }
      )
      .addCase(cancelBooking.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, setCurrentBooking, updateBookingStatus } =
  bookingSlice.actions;
export default bookingSlice.reducer;
