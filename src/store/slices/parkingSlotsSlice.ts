import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ParkingSlot } from "../../types";
import * as parkingService from "../../services/parkingService";

interface ParkingSlotsState {
  slots: ParkingSlot[];
  filteredSlots: ParkingSlot[];
  selectedSlot: ParkingSlot | null;
  isLoading: boolean;
  error: string | null;
  filters: {
    floor: number | null;
    status: ParkingSlot["status"] | "all";
    priceRange: [number, number];
  };
}

const initialState: ParkingSlotsState = {
  slots: [],
  filteredSlots: [],
  selectedSlot: null,
  isLoading: false,
  error: null,
  filters: {
    floor: null,
    status: "all",
    priceRange: [0, 1000],
  },
};

// Async thunks
export const fetchParkingSlots = createAsyncThunk(
  "parkingSlots/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await parkingService.getAvailableSlots();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch parking slots"
      );
    }
  }
);

const parkingSlotsSlice = createSlice({
  name: "parkingSlots",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setSelectedSlot: (state, action: PayloadAction<ParkingSlot | null>) => {
      state.selectedSlot = action.payload;
    },
    updateSlotStatus: (
      state,
      action: PayloadAction<{ id: string; status: ParkingSlot["status"] }>
    ) => {
      const slot = state.slots.find((s) => s.id === action.payload.id);
      if (slot) {
        slot.status = action.payload.status;
      }
      state.filteredSlots = applyFilters(state.slots, state.filters);
    },
    setFilters: (
      state,
      action: PayloadAction<Partial<ParkingSlotsState["filters"]>>
    ) => {
      state.filters = { ...state.filters, ...action.payload };
      state.filteredSlots = applyFilters(state.slots, state.filters);
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.filteredSlots = state.slots;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchParkingSlots.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(
        fetchParkingSlots.fulfilled,
        (state, action: PayloadAction<ParkingSlot[]>) => {
          state.isLoading = false;
          state.slots = action.payload;
          state.filteredSlots = applyFilters(action.payload, state.filters);
          state.error = null;
        }
      )
      .addCase(fetchParkingSlots.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// Helper function to apply filters
function applyFilters(
  slots: ParkingSlot[],
  filters: ParkingSlotsState["filters"]
): ParkingSlot[] {
  return slots.filter((slot) => {
    const floorMatch = filters.floor === null || slot.floor === filters.floor;
    const statusMatch =
      filters.status === "all" || slot.status === filters.status;
    const priceMatch =
      slot.pricePerHour >= filters.priceRange[0] &&
      slot.pricePerHour <= filters.priceRange[1];
    return floorMatch && statusMatch && priceMatch;
  });
}

export const {
  clearError,
  setSelectedSlot,
  updateSlotStatus,
  setFilters,
  clearFilters,
} = parkingSlotsSlice.actions;
export default parkingSlotsSlice.reducer;
