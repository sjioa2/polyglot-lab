import { AuthShell } from "@/components/auth-shell";
import { ResetPasswordNotice } from "@/components/account-forms";
import { RouteGate } from "@/components/route-gate";

export default function ResetPasswordPage() {
  return (
    <RouteGate mode="public">
      <AuthShell><ResetPasswordNotice /></AuthShell>
    </RouteGate>
  );
}
