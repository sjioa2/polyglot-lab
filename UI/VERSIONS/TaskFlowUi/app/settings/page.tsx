import { SettingsForm, SignOutButton } from "@/components/account-forms";
import { RouteGate } from "@/components/route-gate";

export default function SettingsPage() {
  return (
    <RouteGate mode="protected">
      <main className="dashboard-wrap settings-page">
        <div className="settings-topbar">
          <p className="eyebrow">TASKFLOW</p>
          <SignOutButton />
        </div>
        <SettingsForm />
      </main>
    </RouteGate>
  );
}
