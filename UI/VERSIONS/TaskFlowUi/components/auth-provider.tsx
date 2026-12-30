"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  ApiError,
  apiRequest,
  resetUnauthorizedHandling,
  setUnauthorizedHandler,
  type ApiResponse,
  type CurrentUser,
} from "@/lib/api-client";
import type { ProfileValues } from "@/lib/validation";

type LoginResponse = {
  token: string;
  expiresAfterInactivity: string;
};

type AuthContextValue = {
  token: string | null;
  user: CurrentUser | null;
  restoringSession: boolean;
  sessionExpired: boolean;
  signOutNotice: string;
  signIn: (email: string, password: string) => Promise<CurrentUser>;
  signOut: () => Promise<void>;
  updateProfile: (values: ProfileValues) => Promise<void>;
  completeOnboarding: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);
const SESSION_TOKEN_KEY = "taskflow.session.token";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [restoringSession, setRestoringSession] = useState(true);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [signOutNotice, setSignOutNotice] = useState("");

  const handleUnauthorized = useCallback(() => {
    window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
    setToken(null);
    setUser(null);
    setSessionExpired(true);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized);
    return () => setUnauthorizedHandler(null);
  }, [handleUnauthorized]);

  useEffect(() => {
    const savedToken = window.sessionStorage.getItem(SESSION_TOKEN_KEY);
    if (!savedToken) {
      queueMicrotask(() => setRestoringSession(false));
      return;
    }
    let active = true;
    resetUnauthorizedHandling();
    queueMicrotask(() => {
      if (active) setToken(savedToken);
    });
    void apiRequest<ApiResponse<CurrentUser>>("/api/auth/me", { token: savedToken })
      .then((current) => {
        if (!active) return;
        if (!current.success || !current.data) throw new Error(current.message || "Profile unavailable.");
        setUser(current.data);
      })
      .catch(() => {
        if (!active) return;
        window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
        setToken(null);
        setUser(null);
      })
      .finally(() => {
        if (active) setRestoringSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setSessionExpired(false);
    setSignOutNotice("");
    resetUnauthorizedHandling();
    const response = await apiRequest<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: { username: email, password },
    });

    if (!response.token) throw new Error("The server did not return a sign-in token.");
    setToken(response.token);
    window.sessionStorage.setItem(SESSION_TOKEN_KEY, response.token);

    try {
      const current = await apiRequest<ApiResponse<CurrentUser>>("/api/auth/me", {
        token: response.token,
      });
      setUser(current.data);
      return current.data;
    } catch (error) {
      window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
      setToken(null);
      setUser(null);
      throw error;
    }
  }, []);

  const signOut = useCallback(async () => {
    const activeToken = token;
    setSignOutNotice("");
    try {
      if (activeToken) {
        await apiRequest("/api/auth/logout", { method: "POST", token: activeToken });
      }
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setSessionExpired(true);
      } else {
        setSignOutNotice("You were signed out locally, but the server logout could not be confirmed.");
      }
    } finally {
      window.sessionStorage.removeItem(SESSION_TOKEN_KEY);
      setToken(null);
      setUser(null);
    }
  }, [token]);

  const updateProfile = useCallback(async (values: ProfileValues) => {
    if (!token || !user) throw new Error("Your session has ended. Please sign in again.");
    const result = await apiRequest<ApiResponse<CurrentUser>>("/api/auth/me", {
      method: "PUT",
      token,
      body: values,
    });
    setUser(result.data);
  }, [token, user]);

  const completeOnboarding = useCallback(async () => {
    if (!token) throw new Error("Your session has ended. Please sign in again.");
    const result = await apiRequest<ApiResponse<CurrentUser>>("/api/auth/me/onboarding", {
      method: "POST",
      token,
    });
    setUser(result.data);
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      restoringSession,
      sessionExpired,
      signOutNotice,
      signIn,
      signOut,
      updateProfile,
      completeOnboarding,
    }),
    [token, user, restoringSession, sessionExpired, signOutNotice, signIn, signOut, updateProfile, completeOnboarding],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth must be used within AuthProvider.");
  return auth;
}
