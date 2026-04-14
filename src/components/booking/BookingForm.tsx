"use client";

import { useMemo, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { addDays, format, parseISO } from "date-fns";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DatePicker } from "@/components/booking/DatePicker";
import { TimeSlotSelector } from "@/components/booking/TimeSlotSelector";
import { GuestInfoStep } from "@/components/booking/GuestInfoStep";
import { EventDetailsStep } from "@/components/booking/EventDetailsStep";
import { ReviewStep } from "@/components/booking/ReviewStep";
import { useBookingFormStore } from "@/hooks/useBookingForm";
import { bookingFormSchema } from "@/lib/validations/booking.schema";
import { currency } from "@/lib/utils/date.utils";
import { estimateSlotPrice } from "@/lib/utils/pricing";
import type { BookingFormValues, TimeSlot, Venue } from "@/types";

interface BookingFormProps {
  venue: Venue;
  timeSlots: TimeSlot[];
  blockedDates: string[];
  submitAction: (values: BookingFormValues) => Promise<{ ok: boolean; ref?: string; error?: string }>;
  initialDate?: string;
}

export function BookingForm({
  venue,
  timeSlots,
  blockedDates,
  submitAction,
  initialDate,
}: BookingFormProps) {
  const router = useRouter();
  const { currentStep, setStep, reset } = useBookingFormStore();
  const [isSubmitting, startSubmitting] = useTransition();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    initialDate ? parseISO(initialDate) : undefined,
  );
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      venueSlug: venue.slug,
      bookingDate: initialDate ?? "",
      timeSlotId: "",
      durationType: "half_day",
      guestName: "",
      guestEmail: "",
      guestPhone: "",
      organization: "",
      eventName: "",
      eventType: "corporate",
      expectedGuests: venue.capacity,
      specialRequests: "",
      termsAccepted: false,
    },
  });

  const slotCards = useMemo(
    () =>
      timeSlots.map((slot) => ({
        ...slot,
        price: estimateSlotPrice(venue, slot),
      })),
    [timeSlots, venue],
  );

  const watchedTimeSlotId = useWatch({ control: form.control, name: "timeSlotId" });
  const watchedBookingDate = useWatch({ control: form.control, name: "bookingDate" });
  const watchedExpectedGuests = useWatch({ control: form.control, name: "expectedGuests" });
  const watchedGuestName = useWatch({ control: form.control, name: "guestName" });
  const watchedGuestEmail = useWatch({ control: form.control, name: "guestEmail" });
  const watchedGuestPhone = useWatch({ control: form.control, name: "guestPhone" });
  const watchedEventName = useWatch({ control: form.control, name: "eventName" });
  const watchedEventType = useWatch({ control: form.control, name: "eventType" });
  const watchedOrganization = useWatch({ control: form.control, name: "organization" });
  const selectedSlot = slotCards.find((slot) => slot.id === watchedTimeSlotId);
  const estimatedPrice = selectedSlot ? estimateSlotPrice(venue, selectedSlot) : venue.pricePerHour;
  const disabledDates = [
    ...Array.from({ length: 3 }, (_, index) => addDays(new Date(), index)),
    ...blockedDates.map((value) => parseISO(value)),
  ];

  const nextStep = async () => {
    const fields =
      currentStep === 1
        ? ["bookingDate", "timeSlotId", "durationType"]
        : currentStep === 2
          ? [
              "guestName",
              "guestEmail",
              "guestPhone",
              "eventName",
              "eventType",
              "expectedGuests",
            ]
          : ["termsAccepted"];

    const valid = await form.trigger(fields as (keyof BookingFormValues)[]);

    if (valid && currentStep < 3) {
      setStep(currentStep + 1);
    }
  };

  const previousStep = () => {
    if (currentStep > 1) {
      setStep(currentStep - 1);
    }
  };

  const onSubmit = form.handleSubmit((values) => {
    startSubmitting(async () => {
      const result = await submitAction(values);

      if (!result.ok || !result.ref) {
        toast.error(result.error ?? "Booking request failed.");
        return;
      }

      toast.success("Booking request submitted.");
      reset();
      router.push(
        `/booking/confirmation?ref=${encodeURIComponent(result.ref)}&email=${encodeURIComponent(values.guestEmail)}`,
      );
    });
  });

  return (
    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">
              Booking request
            </p>
            <h1 className="display-title mt-2 text-5xl text-[var(--color-text)]">Reserve {venue.name}</h1>
          </div>
          <Badge status="live">Step {currentStep} of 3</Badge>
        </div>

        <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/8">
          <div
            className="h-full rounded-full bg-[linear-gradient(135deg,#e8c97a_0%,#c9a84c_48%,#8a6a1f_100%)] transition-all"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>

        <form className="mt-8 space-y-8" onSubmit={onSubmit}>
          {currentStep === 1 ? (
            <div className="space-y-8">
              <DatePicker
                selected={selectedDate}
                onSelect={(date) => {
                  setSelectedDate(date);
                  form.setValue("bookingDate", date ? format(date, "yyyy-MM-dd") : "", {
                    shouldValidate: true,
                  });
                }}
                disabledDates={disabledDates}
              />
              {form.formState.errors.bookingDate?.message ? (
                <p className="text-sm text-[var(--color-rejected)]">
                  {form.formState.errors.bookingDate.message}
                </p>
              ) : null}

              <TimeSlotSelector
                value={watchedTimeSlotId}
                slots={slotCards}
                onChange={(slotId, durationType) => {
                  form.setValue("timeSlotId", slotId, { shouldValidate: true });
                  form.setValue("durationType", durationType, { shouldValidate: true });
                }}
              />
            </div>
          ) : null}

          {currentStep === 2 ? (
            <div className="space-y-6">
              <EventDetailsStep />
              <GuestInfoStep register={form.register} errors={form.formState.errors} />
            </div>
          ) : null}

          {currentStep === 3 ? (
            <div className="space-y-6">
              <ReviewStep
                venue={venue}
                slot={selectedSlot}
                estimatedPrice={estimatedPrice}
                values={{
                  bookingDate: watchedBookingDate,
                  guestName: watchedGuestName,
                  guestEmail: watchedGuestEmail,
                  guestPhone: watchedGuestPhone,
                  eventName: watchedEventName,
                  eventType: watchedEventType ?? "",
                  expectedGuests: watchedExpectedGuests ?? 0,
                  organization: watchedOrganization,
                }}
              />
              <label className="flex items-start gap-3 rounded-[24px] border border-white/8 bg-black/10 p-4 text-sm text-[var(--color-text-muted)]">
                <input type="checkbox" className="mt-1 size-4 accent-[var(--color-gold)]" {...form.register("termsAccepted")} />
                <span>I confirm the details are accurate and understand this request is subject to review.</span>
              </label>
              {form.formState.errors.termsAccepted?.message ? (
                <p className="text-sm text-[var(--color-rejected)]">
                  {form.formState.errors.termsAccepted.message}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-white/8 pt-6 sm:flex-row sm:justify-between">
            <Button type="button" variant="ghost" onClick={previousStep} disabled={currentStep === 1}>
              Back
            </Button>
            {currentStep < 3 ? (
              <Button type="button" onClick={nextStep}>
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Booking Request"}
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card className="h-fit rounded-[36px] p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-gold-light)]">Sidebar preview</p>
        <h2 className="display-title mt-3 text-4xl text-[var(--color-text)]">{venue.name}</h2>
        <div className="mt-6 space-y-4 rounded-[28px] border border-white/8 bg-black/10 p-5">
          <PreviewItem label="Selected date" value={watchedBookingDate || "Choose a date"} />
          <PreviewItem label="Selected slot" value={selectedSlot ? `${selectedSlot.label} (${selectedSlot.startTime} - ${selectedSlot.endTime})` : "Choose a slot"} />
          <PreviewItem label="Expected guests" value={String(watchedExpectedGuests || venue.capacity)} />
          <PreviewItem label="Estimated price" value={currency(estimatedPrice)} />
        </div>
      </Card>
    </div>
  );
}

function PreviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-sm text-[var(--color-text-muted)]">{label}</span>
      <span className="text-right text-sm text-[var(--color-text)]">{value}</span>
    </div>
  );
}
