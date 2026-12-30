"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useAuth } from "@/components/auth-provider";
import { loginSchema, profileSchema, type LoginValues, type ProfileValues } from "@/lib/validation";

function FormNotice({
  children,
  error = false,
}: {
  children: ReactNode;
  error?: boolean;
}) {
  return (
    <p className={`form-message${error ? " error" : ""}`} role={error ? "alert" : "status"}>
      {children}
    </p>
  );
}

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function TextControl({
  id,
  type = "text",
  autoComplete,
  invalid,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  invalid?: boolean;
}) {
  return (
    <input
      className="control"
      id={id}
      type={type}
      autoComplete={autoComplete}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${id}-error` : undefined}
      {...props}
    />
  );
}

export function WelcomeScreen() {
  return (
    <>
      <h1 className="page-title">Welcome</h1>
      <p className="page-description">Manage your profile and preferences in one place.</p>
      <div className="form-stack">
        <Link className="button" href="/login">Sign in</Link>
        <p className="form-message">Accounts are provisioned by your administrator.</p>
      </div>
    </>
  );
}

export function LoginForm() {
  const { signIn, sessionExpired, signOutNotice } = useAuth();
  const router = useRouter();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setBusy(true);
    setNotice("");
    try {
      const user = await signIn(values.email, values.password);
      router.replace(user.onboardingCompletedAt ? "/dashboard" : "/onboarding");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Sign-in failed. Please try again.");
    } finally {
      setBusy(false);
    }
  });

  return (
    <>
      <h1 className="page-title">Log in</h1>
      <form className="form-stack" onSubmit={onSubmit} noValidate>
        <FormField id="login-email" label="Email" error={errors.email?.message}>
          <TextControl id="login-email" type="email" autoComplete="email" invalid={!!errors.email} {...register("email")} />
        </FormField>
        <FormField id="login-password" label="Password" error={errors.password?.message}>
          <TextControl id="login-password" type="password" autoComplete="current-password" invalid={!!errors.password} {...register("password")} />
        </FormField>
        {sessionExpired && (
          <FormNotice error>Your session expired due to inactivity. Please sign in again.</FormNotice>
        )}
        {signOutNotice && <FormNotice error>{signOutNotice}</FormNotice>}
        {notice && <FormNotice error>{notice}</FormNotice>}
        <button className="button" type="submit" disabled={busy}>
          {busy ? "Signing in…" : "Log in"}
        </button>
        <div className="form-footer">
          <Link className="button-link" href="/reset-password">Forgot password?</Link>
        </div>
        <p className="form-message">Need an account? Contact your administrator.</p>
      </form>
    </>
  );
}

export function RegistrationNotice() {
  return (
    <>
      <h1 className="page-title">Account access</h1>
      <p className="page-description">
        Public registration is not available. Ask your administrator to provision an account.
      </p>
      <Link className="button" href="/login">Back to sign in</Link>
    </>
  );
}

export function ResetPasswordNotice() {
  return (
    <>
      <h1 className="page-title">Reset password</h1>
      <p className="page-description">
        Password reset is not available in this app yet. Contact your administrator for help.
      </p>
      <Link className="button" href="/login">Back to sign in</Link>
    </>
  );
}

function ProfileForm({ settings }: { settings: boolean }) {
  const { user, updateProfile, completeOnboarding } = useAuth();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: user?.displayName ?? "",
      timeZone: user?.timeZone ?? "UTC",
      locale: user?.locale ?? "en-US",
      theme: user?.theme ?? "system",
      emailNotificationsEnabled: user?.emailNotificationsEnabled ?? true,
      pushNotificationsEnabled: user?.pushNotificationsEnabled ?? true,
    },
  });

  useEffect(() => {
    if (!user) return;
    reset({
      displayName: user.displayName,
      timeZone: user.timeZone,
      locale: user.locale,
      theme: user.theme,
      emailNotificationsEnabled: user.emailNotificationsEnabled,
      pushNotificationsEnabled: user.pushNotificationsEnabled,
    });
  }, [reset, user]);

  if (!user) return <div className="loading-state" role="status">Loading your profile…</div>;

  const onSubmit = handleSubmit(async (values) => {
    setBusy(true);
    setNotice("");
    try {
      await updateProfile(values);
      if (!settings) await completeOnboarding();
      else setNotice("Your changes have been saved.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "We couldn’t save your changes.");
    } finally {
      setBusy(false);
    }
  });

  const onSkip = async () => {
    setBusy(true);
    setNotice("");
    try {
      await completeOnboarding();
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Onboarding could not be completed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h1 className="page-title">
        {settings ? "Account settings" : `Welcome, ${user.displayName.split(" ")[0]}`}
      </h1>
      <form className={settings ? "settings-form" : "form-stack"} onSubmit={onSubmit} noValidate>
        <div className={settings ? "settings-grid" : "form-stack"}>
          <FormField id="display-name" label="Display name" error={errors.displayName?.message}>
            <TextControl id="display-name" autoComplete="name" invalid={!!errors.displayName} {...register("displayName")} />
          </FormField>
          {settings && (
            <FormField id="settings-email" label="Email">
              <TextControl id="settings-email" type="email" value={user.email} readOnly aria-readonly="true" />
            </FormField>
          )}
          <FormField id="time-zone" label="Time zone" error={errors.timeZone?.message}>
            <TextControl id="time-zone" autoComplete="off" invalid={!!errors.timeZone} {...register("timeZone")} />
          </FormField>
          {settings && (
            <FormField id="locale" label="Locale" error={errors.locale?.message}>
              <TextControl id="locale" autoComplete="off" invalid={!!errors.locale} {...register("locale")} />
            </FormField>
          )}
          {settings && (
            <FormField id="locale" label="Locale" error={errors.locale?.message}>
              <TextControl id="locale" autoComplete="off" invalid={!!errors.locale} {...register("locale")} />
            </FormField>
          )}
          <FormField id="theme" label="Theme" error={errors.theme?.message}>
            <select id="theme" className="control" {...register("theme")}>
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </FormField>
        </div>
        <section className="info-card" aria-labelledby="notifications-title">
          <strong id="notifications-title">Notifications</strong>
          {settings ? (
            <>
              <label className="checkbox-row">
                <input type="checkbox" {...register("emailNotificationsEnabled")} />
                Email notifications
              </label>
              <label className="checkbox-row">
                <input type="checkbox" {...register("pushNotificationsEnabled")} />
                Push notifications
              </label>
            </>
          ) : (
            <span>
              Email: {user.emailNotificationsEnabled ? "on" : "off"}. Push:{" "}
              {user.pushNotificationsEnabled ? "on" : "off"}
            </span>
          )}
        </section>
        <section className="info-card" aria-labelledby="assigned-roles-title">
          <strong id="assigned-roles-title">Assigned roles</strong>
          <span>{user.roles.map((role) => role.replaceAll("_", " ")).join(" · ")}</span>
          <span className="form-message">Only a super administrator can change account roles.</span>
        </section>
        {notice && <FormNotice error={notice !== "Your changes have been saved."}>{notice}</FormNotice>}
        <button className="button" type="submit" disabled={busy}>
          {busy ? "Saving…" : settings ? "Save changes" : "Continue to dashboard"}
        </button>
        {settings ? (
          <div className="form-footer">
            <Link className="button-link" href="/dashboard">Cancel</Link>
          </div>
        ) : (
          <button className="button-link" type="button" onClick={onSkip} disabled={busy}>Skip for now</button>
        )}
      </form>
    </>
  );
}

export function OnboardingForm() {
  return <ProfileForm settings={false} />;
}

export function SettingsForm() {
  return <ProfileForm settings />;
}

export function SignOutButton() {
  const { signOut } = useAuth();
  const [busy, setBusy] = useState(false);

  const handleSignOut = async () => {
    setBusy(true);
    await signOut();
    setBusy(false);
  };

  return (
    <button className="button-link" type="button" onClick={handleSignOut} disabled={busy}>
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
