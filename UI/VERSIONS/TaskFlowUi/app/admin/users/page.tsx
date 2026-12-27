"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { RouteGate } from "@/components/route-gate";
import { SignOutButton } from "@/components/account-forms";
import { useAuth } from "@/components/auth-provider";
import { apiRequest, type ApiResponse, type CurrentUser } from "@/lib/api-client";
import {
  provisionUserSchema,
  type ProvisionUserValues,
} from "@/lib/validation";

const AVAILABLE_ROLES = ["SUPER_ADMIN", "ADMIN", "DEVELOPER", "END_USER"] as const;
type RoleName = (typeof AVAILABLE_ROLES)[number];
const LEGACY_ROLE_CODES: Record<RoleName, number> = {
  SUPER_ADMIN: 1,
  ADMIN: 2,
  DEVELOPER: 3,
  END_USER: 4,
};

function CreateUserForm({
  token,
  onCreated,
}: {
  token: string;
  onCreated: (user: CurrentUser) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ProvisionUserValues>({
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
  const primaryRole = useWatch({ control, name: "primaryRole" });

  const submit = handleSubmit(async (values) => {
    setBusy(true);
    setNotice("");
    setError("");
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
      onCreated(response.data);
      reset({
        displayName: "",
        email: "",
        password: "",
        statusCode: undefined,
        primaryRole: "END_USER",
        additionalRoles: [],
      });
      setNotice("Account created. Deliver the initial password through an approved secure channel.");
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : "Could not create the account.");
    } finally {
      setBusy(false);
    }
  });

  return (
    <section className="info-card create-user-card" aria-labelledby="create-user-title">
      <h2 className="dashboard-title" id="create-user-title">Add a user</h2>
      <p className="page-description">
        Accounts are provisioned by a super administrator. Public self-registration is disabled.
      </p>
      <form className="form-stack" onSubmit={submit} noValidate>
        <div className="settings-grid">
          <div className="field">
            <label htmlFor="new-display-name">Display name</label>
            <input id="new-display-name" className="control" autoComplete="name" aria-invalid={!!errors.displayName} {...register("displayName")} />
            {errors.displayName && <p className="field-error" role="alert">{errors.displayName.message}</p>}
          </div>
          <div className="field">
            <label htmlFor="new-email">Email</label>
            <input id="new-email" className="control" type="email" autoComplete="email" aria-invalid={!!errors.email} {...register("email")} />
            {errors.email && <p className="field-error" role="alert">{errors.email.message}</p>}
          </div>
          <div className="field">
            <label htmlFor="new-password">Initial password</label>
            <input id="new-password" className="control" type="password" autoComplete="new-password" aria-invalid={!!errors.password} {...register("password")} />
            <span className="field-hint">At least 12 characters. It is not emailed automatically.</span>
            {errors.password && <p className="field-error" role="alert">{errors.password.message}</p>}
          </div>
          <div className="field">
            <label htmlFor="new-status">Status code</label>
            <input id="new-status" className="control" type="number" step="1" aria-invalid={!!errors.statusCode} {...register("statusCode", { valueAsNumber: true })} />
            <span className="field-hint">Enter the code defined by your environment; the app does not infer status meanings.</span>
            {errors.statusCode && <p className="field-error" role="alert">{errors.statusCode.message}</p>}
          </div>
          <div className="field">
            <label htmlFor="new-primary-role">Primary role</label>
            <select id="new-primary-role" className="control" {...register("primaryRole")}>
              {AVAILABLE_ROLES.map((role) => (
                <option key={role} value={role}>{role.replaceAll("_", " ")}</option>
              ))}
            </select>
            <span className="field-hint">This also sets the legacy numeric role field.</span>
          </div>
        </div>
        <fieldset className="role-fieldset">
          <legend>Additional roles</legend>
          <div className="role-checkboxes">
            {AVAILABLE_ROLES.filter((role) => role !== primaryRole).map((role) => (
              <label className="checkbox-row" key={role}>
                <input type="checkbox" value={role} {...register("additionalRoles")} />
                {role.replaceAll("_", " ")}
              </label>
            ))}
          </div>
          <span className="field-hint">The primary role is included automatically.</span>
        </fieldset>
        {notice && <p className="form-message" role="status">{notice}</p>}
        {error && <p className="form-message error" role="alert">{error}</p>}
        <button className="button" type="submit" disabled={busy}>
          {busy ? "Creating account…" : "Create user"}
        </button>
      </form>
    </section>
  );
}

function UserRoleManagement() {
  const { token } = useAuth();
  const [users, setUsers] = useState<CurrentUser[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, RoleName[]>>({});
  const [loading, setLoading] = useState(true);
  const [busyUserId, setBusyUserId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const addUser = (user: CurrentUser) => {
    setUsers((current) => [...current, user].sort((a, b) => a.email.localeCompare(b.email)));
    setSelectedRoles((current) => ({ ...current, [user.id]: user.roles }));
  };

  useEffect(() => {
    if (!token) return;
    let active = true;
    void apiRequest<ApiResponse<CurrentUser[]>>("/api/users", { token })
      .then((response) => {
        if (!active) return;
        setUsers(response.data);
        setSelectedRoles(
          Object.fromEntries(response.data.map((user) => [user.id, user.roles])),
        );
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(loadError instanceof Error ? loadError.message : "Could not load users.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const toggleRole = (userId: string, role: RoleName, checked: boolean) => {
    setSelectedRoles((current) => {
      const existing = current[userId] ?? [];
      const next = checked
        ? Array.from(new Set([...existing, role]))
        : existing.filter((value) => value !== role);
      return { ...current, [userId]: next };
    });
    setNotice("");
  };

  const saveRoles = async (target: CurrentUser) => {
    if (!token) return;
    const roles = selectedRoles[target.id] ?? [];
    if (roles.length === 0) {
      setError("Each account must have at least one role.");
      return;
    }
    setBusyUserId(target.id);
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
      setBusyUserId(null);
    }
  };

  return (
    <main className="dashboard-wrap user-admin-page">
      <header className="settings-topbar">
        <div>
          <p className="eyebrow">TASKFLOW · ADMINISTRATION</p>
          <h1 className="dashboard-title">User access</h1>
        </div>
        <SignOutButton />
      </header>
      <p className="page-description">
        Assign one or more roles per user. Changes are enforced by the API, not just this screen.
      </p>
      {notice && <p className="form-message" role="status">{notice}</p>}
      {error && <p className="form-message error" role="alert">{error}</p>}
      {token && <CreateUserForm token={token} onCreated={addUser} />}
      {loading ? (
        <div className="loading-state" role="status">Loading users…</div>
      ) : users.length === 0 ? (
        <section className="info-card">No user accounts were found.</section>
      ) : (
        <div className="user-admin-list">
          {users.map((target) => (
            <section className="info-card user-admin-card" key={target.id}>
              <div>
                <strong>{target.displayName}</strong>
                <span>{target.email}</span>
              </div>
              <div className="role-checkboxes" aria-label={`Roles for ${target.email}`}>
                {AVAILABLE_ROLES.map((role) => (
                  <label className="checkbox-row" key={role}>
                    <input
                      type="checkbox"
                      checked={(selectedRoles[target.id] ?? []).includes(role)}
                      onChange={(event) => toggleRole(target.id, role, event.target.checked)}
                    />
                    {role.replaceAll("_", " ")}
                  </label>
                ))}
              </div>
              <button
                className="button"
                type="button"
                disabled={busyUserId === target.id ||
                  JSON.stringify(selectedRoles[target.id] ?? []) === JSON.stringify(target.roles)}
                onClick={() => void saveRoles(target)}
              >
                {busyUserId === target.id ? "Saving…" : "Save roles"}
              </button>
            </section>
          ))}
        </div>
      )}
      <Link className="button-link" href="/dashboard">Back to dashboard</Link>
    </main>
  );
}

export default function UserAccessPage() {
  return (
    <RouteGate mode="super-admin">
      <UserRoleManagement />
    </RouteGate>
  );
}
