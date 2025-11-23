import { format, formatDistance, formatRelative, parseISO } from "date-fns";

export const formatDate = (
  date: string | Date,
  formatStr: string = "PPpp"
): string => {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const formatDateRelative = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return formatRelative(dateObj, new Date());
};

export const formatDateDistance = (date: string | Date): string => {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return formatDistance(dateObj, new Date(), { addSuffix: true });
};

export const formatCurrency = (
  amount: number,
  currency: string = "MYR"
): string => {
  return new Intl.NumberFormat("ms-MY", {
    style: "currency",
    currency: currency,
  }).format(amount);
};

export const formatDuration = (hours: number): string => {
  if (hours < 1) {
    return `${Math.round(hours * 60)} minutes`;
  }
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  if (minutes === 0) {
    return `${wholeHours} hour${wholeHours > 1 ? "s" : ""}`;
  }
  return `${wholeHours}h ${minutes}m`;
};

export const calculateDuration = (
  startTime: string,
  endTime: string
): number => {
  const start = new Date(startTime);
  const end = new Date(endTime);
  return (end.getTime() - start.getTime()) / (1000 * 60 * 60); // hours
};
