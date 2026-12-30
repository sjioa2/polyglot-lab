"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { AppHeader } from "@/components/app-header";

type GateMode = "public" | "protected" | "onboarding" | "super-admin";

export function RouteGate({
  mode,
  children,
}: {
  mode: GateMode;
  children: ReactNode;
}) {
  const router = useRouter();
  const { token, user, restoringSession } = useAuth();

  let destination: string | null = null;
  let ready = false;

  if (restoringSession) {
  } else if (mode === "public") {
    if (!token) ready = true;
    else if (user) destination = user.onboardingCompletedAt ? "/dashboard" : "/onboarding";
  } else if (!token) {
    destination = "/login";
  } else if (user) {
    if (mode === "onboarding" && user.onboardingCompletedAt) destination = "/dashboard";
    else if (mode === "protected" && !user.onboardingCompletedAt) destination = "/onboarding";
    else if (mode === "super-admin") {
      if (!user.onboardingCompletedAt) destination = "/onboarding";
      else if (!user.roles.includes("SUPER_ADMIN")) destination = "/dashboard";
      else ready = true;
    } else ready = true;
  }

  useEffect(() => {
    if (destination) router.replace(destination);
  }, [destination, router]);

  if (!ready) {
    return <div className="loading-state" role="status">Loading your workspace…</div>;
  }

  return (
    <div className="app-shell">
      <AppHeader />
      <main className="app-content">{children}</main>
    </div>
  );
}
