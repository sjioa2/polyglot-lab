"use client";

import Link from "next/link";
import { RouteGate } from "@/components/route-gate";
import { useAuth } from "@/components/auth-provider";

function ProfileContent() {
  const { user } = useAuth();
  if (!user) return <div className="loading-state" role="status">Loading your profile…</div>;
  return (
    <main className="dashboard-wrap profile-page">
      <p className="eyebrow">SJIOA2 ACCOUNT</p>
      <h1 className="dashboard-title">My Profile</h1>
      {user.mustChangePassword && (
        <div className="profile-notice" role="alert">
          <strong>Password change required</strong>
          <Link className="button-link" href="/reset-password">Change password</Link>
        </div>
      )}
      <div className="profile-details">
        <section className="info-card"><strong>Name</strong><span>{user.displayName || "Not provided"}</span></section>
        <section className="info-card"><strong>Email</strong><span>{user.email || "Not provided"}</span></section>
        <section className="info-card"><strong>Roles</strong><span>{user.roles?.length ? user.roles.map((role) => role.replaceAll("_", " ")).join(" · ") : "Not provided"}</span></section>
        <section className="info-card"><strong>Time zone</strong><span>{user.timeZone || "Not provided"}</span></section>
        <section className="info-card"><strong>Locale</strong><span>{user.locale || "Not provided"}</span></section>
        <section className="info-card"><strong>Theme</strong><span>{user.theme || "system"}</span></section>
        <section className="info-card"><strong>Notifications</strong><span>Email: {user.emailNotificationsEnabled ? "on" : "off"} · Push: {user.pushNotificationsEnabled ? "on" : "off"}</span></section>
        {user.createdAt && <section className="info-card"><strong>Account created</strong><span>{new Date(user.createdAt).toLocaleString()}</span></section>}
      </div>
      <Link className="button" href="/settings">Edit preferences</Link>
    </main>
  );
}

export default function ProfilePage() {
  return <RouteGate mode="protected"><ProfileContent /></RouteGate>;
}
