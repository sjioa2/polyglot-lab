"use client";

import { useEffect, useState } from "react";
import { RouteGate } from "@/components/route-gate";
import { useAuth } from "@/components/auth-provider";
import { apiRequest, type ApiResponse, type CurrentUser } from "@/lib/api-client";

const AVAILABLE_ROLES = ["SUPER_ADMIN", "ADMIN", "DEVELOPER", "END_USER"] as const;
type RoleName = (typeof AVAILABLE_ROLES)[number];

function RolesContent() {
  const { token } = useAuth();
  const [users, setUsers] = useState<CurrentUser[]>([]);
  const [roles, setRoles] = useState<Record<string, RoleName[]>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) return;
    let active = true;
    void apiRequest<ApiResponse<CurrentUser[]>>("/api/users", { token })
      .then((response) => {
        if (!active) return;
        setUsers(response.data);
        setRoles(Object.fromEntries(response.data.map((user) => [user.id, user.roles])));
      })
      .catch((loadError) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Could not load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [token]);

  const saveRoles = async (target: CurrentUser) => {
    if (!token) return;
    const nextRoles = roles[target.id] ?? [];
    if (!nextRoles.length) {
      setError("Each account must have at least one role.");
      return;
    }
    setBusyId(target.id);
    setError("");
    setNotice("");
    try {
      const response = await apiRequest<ApiResponse<CurrentUser>>(`/api/users/${target.id}`, {
        method: "PUT",
        token,
        body: {
          email: target.email,
          displayName: target.displayName,
          role: target.role,
          status: target.status,
          timeZone: target.timeZone,
          locale: target.locale,
          theme: target.theme,
          emailNotificationsEnabled: target.emailNotificationsEnabled,
          pushNotificationsEnabled: target.pushNotificationsEnabled,
          roles: nextRoles,
          password: null,
        },
      });
      setUsers((current) => current.map((user) => user.id === target.id ? response.data : user));
      setRoles((current) => ({ ...current, [target.id]: response.data.roles }));
      setNotice(`Roles saved for ${target.email}.`);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save roles.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="dashboard-wrap user-admin-page">
      <p className="eyebrow">TASKFLOW · ADMINISTRATION</p>
      <h1 className="dashboard-title">Roles &amp; Access</h1>
      <p className="page-description">Assign roles to user accounts. Changes are enforced by the API.</p>
      {notice && <p className="form-message" role="status">{notice}</p>}
      {error && <p className="form-message error" role="alert">{error}</p>}
      {loading ? (
        <div className="loading-state" role="status">Loading role assignments…</div>
      ) : users.length === 0 ? (
        <section className="info-card">No user accounts were found.</section>
      ) : (
        <div className="user-admin-list">
          {users.map((target) => (
            <section className="info-card user-admin-card" key={target.id}>
              <div><strong>{target.displayName}</strong><span>{target.email}</span></div>
              <div className="role-checkboxes" aria-label={`Roles for ${target.email}`}>
                {AVAILABLE_ROLES.map((role) => (
                  <label className="checkbox-row" key={role}>
                    <input
                      type="checkbox"
                      checked={(roles[target.id] ?? []).includes(role)}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        setRoles((current) => {
                          const existing = current[target.id] ?? [];
                          const next = checked
                            ? Array.from(new Set([...existing, role]))
                            : existing.filter((value) => value !== role);
                          return { ...current, [target.id]: next };
                        });
                        setNotice("");
                      }}
                    />
                    {role.replaceAll("_", " ")}
                  </label>
                ))}
              </div>
              <button className="button" type="button" disabled={busyId === target.id} onClick={() => void saveRoles(target)}>
                {busyId === target.id ? "Saving…" : "Save roles"}
              </button>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

export default function RolesPage() {
  return <RouteGate mode="super-admin"><RolesContent /></RouteGate>;
}
