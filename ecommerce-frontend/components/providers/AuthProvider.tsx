"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/stores/auth-store";

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { restore } = useAuthStore();

  useEffect(() => {
    restore(); // reidrata o estado do usuário
  }, [restore]);

  return <>{children}</>;
}
