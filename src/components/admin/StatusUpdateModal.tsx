"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

interface StatusUpdateModalProps {
  bookingId: string;
  status: "approved" | "rejected";
  action: (values: { id: string; status: "approved" | "rejected"; adminNotes: string }) => Promise<{ ok: boolean; error?: string }>;
}

export function StatusUpdateModal({ bookingId, status, action }: StatusUpdateModalProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [pending, startTransition] = useTransition();

  const handleSubmit = () => {
    startTransition(async () => {
      const result = await action({ id: bookingId, status, adminNotes: notes });

      if (!result.ok) {
        toast.error(result.error ?? "Could not update booking.");
        return;
      }

      toast.success(`Booking ${status}.`);
      setOpen(false);
      router.refresh();
    });
  };

  return (
    <>
      <Button variant={status === "approved" ? "success" : "danger"} size="sm" onClick={() => setOpen(true)}>
        {status === "approved" ? "Approve" : "Reject"}
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title={`${status === "approved" ? "Approve" : "Reject"} Booking`}>
        <div className="space-y-4">
          <textarea
            className="min-h-36 w-full rounded-[28px] border border-[var(--color-border)] bg-white/5 px-4 py-4 text-sm text-[var(--color-text)] outline-none focus:border-[rgba(201,168,76,0.8)]"
            placeholder="Add a note for the guest"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={pending}>
              {pending ? "Saving..." : "Update Status"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
