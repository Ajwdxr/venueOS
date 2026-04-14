export function generateBookingRef(sequence: number) {
  const year = new Date().getFullYear();
  return `VOS-${year}-${String(sequence).padStart(4, "0")}`;
}
