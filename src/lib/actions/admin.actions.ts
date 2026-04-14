"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from "@/lib/constants/app";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { bookingStatusSchema, adminLoginSchema } from "@/lib/validations/admin.schema";
import { updateBookingStatus } from "@/lib/data";
import type { AdminLoginValues } from "@/types";

export async function loginAdmin(values: AdminLoginValues) {
  const parsed = adminLoginSchema.safeParse(values);

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid credentials." };
  }

  const cookieStore = await cookies();
  const supabase = await createSupabaseServerClient();

  if (supabase) {
    const { error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error) {
      return { ok: false, error: error.message };
    }
  } else if (
    parsed.data.email !== DEMO_ADMIN_EMAIL ||
    parsed.data.password !== DEMO_ADMIN_PASSWORD
  ) {
    return {
      ok: false,
      error: `Use ${DEMO_ADMIN_EMAIL} / ${DEMO_ADMIN_PASSWORD} for the local demo login.`,
    };
  }

  cookieStore.set(ADMIN_SESSION_COOKIE, "active", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  return { ok: true };
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}

export async function changeBookingStatus(values: {
  id: string;
  status: "approved" | "rejected";
  adminNotes: string;
}) {
  const parsed = bookingStatusSchema.safeParse(values);

  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Could not update booking." };
  }

  try {
    await updateBookingStatus(parsed.data.id, parsed.data.status, parsed.data.adminNotes);
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Could not update booking.",
    };
  }
}
