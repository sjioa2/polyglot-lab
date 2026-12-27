"use client";

import Link from "next/link";
import { RouteGate } from "@/components/route-gate";
import { SignOutButton } from "@/components/account-forms";
import { useAuth } from "@/components/auth-provider";

function DashboardContent() {
  const { user } = useAuth();

  if (!user) return <div className="loading-state" role="status">Loading your profile…</div>;

  return (
    <main className="dashboard-wrap dashboard-centered">
      <div className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">TASKFLOW</p>
            <h1 className="dashboard-title">Hi, {user.displayName.split(" ")[0]}</h1>
          </div>
          <SignOutButton />
        </div>
        <div className="dashboard-cards">
          <section className="info-card">
            <strong>Profile</strong>
            <span>{user.email}</span>
            <span className="role-list">{user.roles.map((role) => role.replaceAll("_", " ")).join(" · ")}</span>
          </section>
          <section className="info-card">
            <strong>Preferences</strong>
            <span>{user.timeZone}, {user.locale}</span>
          </section>
          <section className="info-card">
            <strong>Notifications</strong>
            <span>
              Email {user.emailNotificationsEnabled ? "and " : "off; "}
              {user.pushNotificationsEnabled ? "push on" : "push off"}
            </span>
          </section>
        </div>
        <Link className="button" href="/settings">Open settings</Link>
        {user.roles.includes("SUPER_ADMIN") && (
          <Link className="button-link" href="/admin/users">Manage user access</Link>
        )}
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <RouteGate mode="protected">
      <DashboardContent />
    </RouteGate>
  );
}
