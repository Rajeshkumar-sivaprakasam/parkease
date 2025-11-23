import api from "./authService";
import type { ParkingSlot, ApiResponse } from "../types";
import { mockParkingSlots } from "./mockData";

const USE_MOCK_DATA = true;
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getAvailableSlots = async (): Promise<
  ApiResponse<ParkingSlot[]>
> => {
  if (USE_MOCK_DATA) {
    await delay(600);
    return {
      success: true,
      data: mockParkingSlots,
      message: "Parking slots fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<ParkingSlot[]>>("/parking-slots");
  return response.data;
};

export const getSlotById = async (
  id: string
): Promise<ApiResponse<ParkingSlot>> => {
  if (USE_MOCK_DATA) {
    await delay(300);
    const slot = mockParkingSlots.find((s) => s.id === id);
    if (!slot) throw new Error("Slot not found");
    return {
      success: true,
      data: slot,
      message: "Slot fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<ParkingSlot>>(
    `/parking-slots/${id}`
  );
  return response.data;
};

export const getSlotsByFloor = async (
  floor: number
): Promise<ApiResponse<ParkingSlot[]>> => {
  if (USE_MOCK_DATA) {
    await delay(400);
    const slots = mockParkingSlots.filter((s) => s.floor === floor);
    return {
      success: true,
      data: slots,
      message: "Slots fetched successfully",
    };
  }

  const response = await api.get<ApiResponse<ParkingSlot[]>>(
    `/parking-slots?floor=${floor}`
  );
  return response.data;
};
