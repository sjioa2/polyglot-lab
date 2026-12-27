import { AuthShell } from "@/components/auth-shell";
import { OnboardingForm } from "@/components/account-forms";
import { RouteGate } from "@/components/route-gate";

export default function OnboardingPage() {
  return (
    <RouteGate mode="onboarding">
      <AuthShell><OnboardingForm /></AuthShell>
    </RouteGate>
  );
}
