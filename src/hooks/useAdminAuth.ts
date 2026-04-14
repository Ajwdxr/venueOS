"use client";

import { useState } from "react";
import { ADMIN_SESSION_COOKIE } from "@/lib/constants/app";

export function useAdminAuth() {
  const [isAuthenticated] = useState(
    () => typeof document !== "undefined" && document.cookie.includes(ADMIN_SESSION_COOKIE),
  );

  return isAuthenticated;
}
