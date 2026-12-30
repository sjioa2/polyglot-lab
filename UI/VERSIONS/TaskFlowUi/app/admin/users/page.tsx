"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { RouteGate } from "@/components/route-gate";
import { useAuth } from "@/components/auth-provider";
import { apiRequest, type ApiResponse, type CurrentUser } from "@/lib/api-client";
import { provisionUserSchema, type ProvisionUserValues } from "@/lib/validation";

const AVAILABLE_ROLES = ["SUPER_ADMIN", "ADMIN", "DEVELOPER", "END_USER"] as const;
type RoleName = (typeof AVAILABLE_ROLES)[number];

const LEGACY_ROLE_CODES: Record<RoleName, number> = {
  SUPER_ADMIN: 1,
  ADMIN: 2,
  DEVELOPER: 3,
  END_USER: 4,
};

function UserAccessContent() {
  const { token } = useAuth();
  const [users, setUsers] = useState<CurrentUser[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, RoleName[]>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Record<string, { displayName: string; email: string }>>({});
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const form = useForm<ProvisionUserValues>({
    resolver: zodResolver(provisionUserSchema),
    defaultValues: {
      displayName: "",
      email: "",
      password: "",
      statusCode: undefined,
      primaryRole: "END_USER",
      additionalRoles: [],
    },
  });
  const primaryRole = useWatch({ control: form.control, name: "primaryRole" });

  useEffect(() => {
    if (!token) return;
    let active = true;
    void apiRequest<ApiResponse<CurrentUser[]>>("/api/users", { token })
      .then((response) => {
        if (!active) return;
        setUsers(response.data);
        setSelectedRoles(Object.fromEntries(response.data.map((user) => [user.id, user.roles])));
      })
      .catch((loadError) => {
        if (active) setError(loadError instanceof Error ? loadError.message : "Could not load users.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [token]);

  const createUser = form.handleSubmit(async (values) => {
    if (!token) return;
    setBusyId("create");
    setError("");
    setNotice("");
    const roles = Array.from(new Set([values.primaryRole, ...values.additionalRoles]));
    try {
      const response = await apiRequest<ApiResponse<CurrentUser>>("/api/users", {
        method: "POST",
        token,
        body: {
          email: values.email,
          password: values.password,
          displayName: values.displayName,
          role: LEGACY_ROLE_CODES[values.primaryRole],
          status: values.statusCode,
          timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
          locale: "en-US",
          theme: "system",
          emailNotificationsEnabled: true,
          pushNotificationsEnabled: true,
          roles,
        },
      });
      setUsers((current) => [...current, response.data].sort((a, b) => a.email.localeCompare(b.email)));
      setSelectedRoles((current) => ({ ...current, [response.data.id]: response.data.roles }));
      form.reset();
      setNotice("Account created. Deliver the initial password through an approved secure channel.");
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Could not create the user.");
    } finally {
      setBusyId(null);
    }
  });

  const saveRoles = async (target: CurrentUser) => {
    if (!token) return;
    const roles = selectedRoles[target.id] ?? [];
    if (!roles.length) {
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
          roles,
          password: null,
        },
      });
      setUsers((current) => current.map((user) => user.id === target.id ? response.data : user));
      setSelectedRoles((current) => ({ ...current, [target.id]: response.data.roles }));
      setNotice(`Roles saved for ${target.email}.`);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save roles.");
    } finally {
      setBusyId(null);
    }
  };

  const saveUser = async (target: CurrentUser) => {
    if (!token) return;
    const values = draft[target.id];
    if (!values?.displayName.trim() || !values.email.trim()) {
      setError("Display name and email are required.");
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
          email: values.email.trim(),
          displayName: values.displayName.trim(),
          role: target.role,
          status: target.status,
          timeZone: target.timeZone,
          locale: target.locale,
          theme: target.theme,
          emailNotificationsEnabled: target.emailNotificationsEnabled,
          pushNotificationsEnabled: target.pushNotificationsEnabled,
          roles: selectedRoles[target.id] ?? target.roles,
          password: null,
        },
      });
      setUsers((current) => current.map((user) => user.id === target.id ? response.data : user));
      setEditingId(null);
      setNotice(`User updated: ${values.email.trim()}.`);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not update the user.");
    } finally {
      setBusyId(null);
    }
  };

  const deleteUser = async (target: CurrentUser) => {
    if (!token) return;
    if (!window.confirm(`Delete ${target.displayName}? This action cannot be undone from this screen.`)) return;
    setBusyId(target.id);
    setError("");
    setNotice("");
    try {
      await apiRequest(`/api/users/${target.id}`, { method: "DELETE", token });
      setUsers((current) => current.filter((user) => user.id !== target.id));
      setEditingId(null);
      setNotice(`User deleted: ${target.email}.`);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete the user.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <main className="dashboard-wrap user-admin-page">
      <p className="eyebrow">TASKFLOW · ADMINISTRATION</p>
      <h1 className="dashboard-title">User access</h1>
      <p className="page-description">Create and manage user accounts.</p>
      {notice && <p className="form-message" role="status">{notice}</p>}
      {error && <p className="form-message error" role="alert">{error}</p>}

      <section className="info-card create-user-card" aria-labelledby="create-user-title">
        <h2 className="dashboard-title" id="create-user-title">Add a user</h2>
        <p className="page-description">Accounts are provisioned by a super administrator.</p>
        <form className="form-stack" onSubmit={createUser} noValidate>
          <div className="settings-grid">
            <div className="field">
              <label htmlFor="new-display-name">Display name</label>
              <input id="new-display-name" className="control" autoComplete="name" {...form.register("displayName")} />
            </div>
            <div className="field">
              <label htmlFor="new-email">Email</label>
              <input id="new-email" className="control" type="email" autoComplete="email" {...form.register("email")} />
            </div>
            <div className="field">
              <label htmlFor="new-password">Initial password</label>
              <input id="new-password" className="control" type="password" autoComplete="new-password" {...form.register("password")} />
            </div>
            <div className="field">
              <label htmlFor="new-status">Status code</label>
              <input id="new-status" className="control" type="number" {...form.register("statusCode", { valueAsNumber: true })} />
            </div>
            <div className="field">
              <label htmlFor="new-primary-role">Primary role</label>
              <select id="new-primary-role" className="control" {...form.register("primaryRole")}>
                {AVAILABLE_ROLES.map((role) => <option key={role} value={role}>{role.replaceAll("_", " ")}</option>)}
              </select>
            </div>
          </div>
          <fieldset className="role-fieldset">
            <legend>Additional roles</legend>
            <div className="role-checkboxes">
              {AVAILABLE_ROLES.filter((role) => role !== primaryRole).map((role) => (
                <label className="checkbox-row" key={role}>
                  <input type="checkbox" value={role} {...form.register("additionalRoles")} />
                  {role.replaceAll("_", " ")}
                </label>
              ))}
            </div>
          </fieldset>
          <button className="button" type="submit" disabled={busyId === "create"}>
            {busyId === "create" ? "Creating account…" : "Create user"}
          </button>
        </form>
      </section>

      {loading ? (
        <div className="loading-state" role="status">Loading users…</div>
      ) : users.length === 0 ? (
        <section className="info-card">No user accounts were found.</section>
      ) : (
        <div className="user-admin-list">
          {users.map((target) => (
            <section className="info-card user-admin-card" key={target.id}>
              {editingId === target.id ? (
                <div className="user-edit-fields">
                  <div className="field">
                    <label htmlFor={`edit-name-${target.id}`}>Display name</label>
                    <input
                      id={`edit-name-${target.id}`}
                      className="control"
                      value={draft[target.id]?.displayName ?? target.displayName}
                      onChange={(event) => setDraft((current) => ({
                        ...current,
                        [target.id]: { displayName: event.target.value, email: current[target.id]?.email ?? target.email },
                      }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor={`edit-email-${target.id}`}>Email</label>
                    <input
                      id={`edit-email-${target.id}`}
                      className="control"
                      type="email"
                      value={draft[target.id]?.email ?? target.email}
                      onChange={(event) => setDraft((current) => ({
                        ...current,
                        [target.id]: { displayName: current[target.id]?.displayName ?? target.displayName, email: event.target.value },
                      }))}
                    />
                  </div>
                </div>
              ) : (
                <div><strong>{target.displayName}</strong><span>{target.email}</span></div>
              )}
              <div className="role-checkboxes" aria-label={`Roles for ${target.email}`}>
                {AVAILABLE_ROLES.map((role) => (
                  <label className="checkbox-row" key={role}>
                    <input
                      type="checkbox"
                      checked={(selectedRoles[target.id] ?? []).includes(role)}
                      onChange={(event) => {
                        const checked = event.target.checked;
                        setSelectedRoles((current) => {
                          const existing = current[target.id] ?? [];
                          const next = checked
                            ? Array.from(new Set([...existing, role]))
                            : existing.filter((value) => value !== role);
                          return { ...current, [target.id]: next };
                        });
                      }}
                    />
                    {role.replaceAll("_", " ")}
                  </label>
                ))}
              </div>
              <div className="user-card-actions">
                {editingId === target.id ? (
                  <>
                    <button className="button" type="button" disabled={busyId === target.id} onClick={() => void saveUser(target)}>
                      {busyId === target.id ? "Saving…" : "Save user"}
                    </button>
                    <button className="button-link" type="button" onClick={() => setEditingId(null)}>Cancel</button>
                  </>
                ) : (
                  <button
                    className="button-link"
                    type="button"
                    onClick={() => {
                      setEditingId(target.id);
                      setDraft((current) => ({ ...current, [target.id]: { displayName: target.displayName, email: target.email } }));
                    }}
                  >
                    Edit user
                  </button>
                )}
                <button className="button-link danger-link" type="button" disabled={busyId === target.id} onClick={() => void deleteUser(target)}>Delete user</button>
                <button className="button" type="button" disabled={busyId === target.id} onClick={() => void saveRoles(target)}>Save roles</button>
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}

export default function UserAccessPage() {
  return <RouteGate mode="super-admin"><UserAccessContent /></RouteGate>;
}
