// src/theme.ts
// Centralized theme definitions for colors and backgrounds
// This file provides a single source of truth for UI colors, making it easy to adjust the look of the app.

export const theme = {
  // Primary brand colors
  primary: {
    light: "#3b82f6", // blue-500
    dark: "#2563eb", // blue-600
  },
  // Success / informational colors
  success: {
    light: "#22c55e", // green-500
    dark: "#16a34a", // green-600
  },
  // Warning / error colors
  error: {
    light: "#ef4444", // red-500
    dark: "#dc2626", // red-600
  },
  // Background gradients for cards (light / dark mode)
  cardBackgrounds: {
    totalBookings: {
      light: "from-green-500 to-green-600",
      dark: "from-green-900/30 to-green-800/30",
    },
    activeBookings: {
      light: "from-blue-500 to-blue-600",
      dark: "from-blue-900/30 to-blue-800/30",
    },
    totalRevenue: {
      light: "from-purple-500 to-purple-600",
      dark: "from-purple-900/30 to-purple-800/30",
    },
    totalRefunds: {
      light: "from-red-500 to-red-600",
      dark: "from-red-900/30 to-red-800/30",
    },
  },
  // Chart colors
  chart: {
    bookingTrendLine: "#0ea5e9", // rgb(14,165,233)
    refundBar: "#ef4444", // rgb(239,68,68)
    statusDistribution: [
      "#22c55e", // green
      "#3b82f6", // blue
      "#ef4444", // red
    ],
  },
};
