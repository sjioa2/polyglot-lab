import { AuthShell } from "@/components/auth-shell";
import { LoginForm } from "@/components/account-forms";
import { RouteGate } from "@/components/route-gate";

export default function LoginPage() {
  return (
    <RouteGate mode="public">
      <AuthShell><LoginForm /></AuthShell>
    </RouteGate>
  );
}
