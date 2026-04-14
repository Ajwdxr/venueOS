import { addDays, format, isSameDay, parseISO } from "date-fns";

export function formatDateLabel(value: string, pattern = "dd MMM yyyy") {
  return format(parseISO(value), pattern);
}

export function formatDateTimeLabel(value: string, pattern = "dd MMM yyyy, h:mm a") {
  return format(parseISO(value), pattern);
}

export function getMinBookingDate() {
  return addDays(new Date(), 3);
}

export function isDateStringSameDay(left: string, right: string) {
  return isSameDay(parseISO(left), parseISO(right));
}

export function currency(value: number) {
  return new Intl.NumberFormat("en-SG", {
    style: "currency",
    currency: "SGD",
    maximumFractionDigits: 0,
  }).format(value);
}
