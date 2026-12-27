import { AuthShell } from "@/components/auth-shell";
import { RegistrationNotice } from "@/components/account-forms";
import { RouteGate } from "@/components/route-gate";

export default function RegisterPage() {
  return (
    <RouteGate mode="public">
      <AuthShell><RegistrationNotice /></AuthShell>
    </RouteGate>
  );
}
