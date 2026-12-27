import { AuthShell } from "@/components/auth-shell";
import { RouteGate } from "@/components/route-gate";
import { WelcomeScreen } from "@/components/account-forms";

export default function WelcomePage() {
  return (
    <RouteGate mode="public">
      <AuthShell><WelcomeScreen /></AuthShell>
    </RouteGate>
  );
}
