"use client";

import { create } from "zustand";

interface BookingFormState {
  currentStep: number;
  setStep: (step: number) => void;
  reset: () => void;
}

export const useBookingFormStore = create<BookingFormState>((set) => ({
  currentStep: 1,
  setStep: (step) => set({ currentStep: step }),
  reset: () => set({ currentStep: 1 }),
}));
