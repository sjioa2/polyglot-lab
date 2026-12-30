"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  CircleHelp,
  Layers3,
  LogOut,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";

function initials(displayName?: string) {
  const parts = displayName?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (!parts.length) return "SJ";
  return parts.slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
}

export function AppHeader() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [compactLayout, setCompactLayout] = useState(false);
  const [query, setQuery] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1199px)");
    const sync = () => setCompactLayout(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!profileOpen) return;
    const closeOutside = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false);
    };
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        profileButtonRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", closeOutside);
    document.addEventListener("keydown", closeEscape);
    return () => {
      document.removeEventListener("mousedown", closeOutside);
      document.removeEventListener("keydown", closeEscape);
    };
  }, [profileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const closeEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", closeEscape);
    return () => document.removeEventListener("keydown", closeEscape);
  }, [mobileOpen]);

  if (!user) return null;

  const roles = user.roles ?? [];
  const isSuperAdmin = roles.includes("SUPER_ADMIN");
  const isManageActive = pathname === "/manage";
  const isUsersActive = pathname === "/admin/users";
  const isRolesActive = pathname === "/admin/roles";
  const isSettingsActive = pathname === "/settings";

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim().toLowerCase();
    if (value.includes("role") || value.includes("access")) router.push("/admin/roles");
    else if (value.includes("user")) router.push("/admin/users");
    else if (value.includes("setting")) router.push("/settings");
    else if (value.includes("profile")) router.push("/profile");
    else router.push("/manage");
  };

  const handleLogout = async () => {
    setProfileOpen(false);
    setSigningOut(true);
    await signOut();
    router.replace("/login");
  };

  const toggleDesktopSidebar = () => setSidebarCollapsed((current) => !current);

  return (
    <>
      <aside
        id="application-sidebar"
        className={[
          "app-sidebar",
          mobileOpen ? "mobile-open" : "",
          sidebarCollapsed ? "desktop-collapsed" : "",
        ].filter(Boolean).join(" ")}
        aria-label="Application sidebar"
      >
        <div className="sidebar-brand">
          <Link className="brand-mark" href="/dashboard" aria-label="SJIOA2 dashboard">
            <span className="brand-symbol" aria-hidden="true">SJ</span>
            <span>SJIOA2</span>
          </Link>
          <button className="mobile-close" type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          <Link className={isManageActive ? "sidebar-link active" : "sidebar-link"} href="/manage" onClick={() => setMobileOpen(false)}>
            <Layers3 size={19} aria-hidden="true" />
            <span>Manage Module</span>
          </Link>
          {isSuperAdmin && (
            <>
              <Link className={isUsersActive ? "sidebar-link active" : "sidebar-link"} href="/admin/users" onClick={() => setMobileOpen(false)}>
                <Users size={19} aria-hidden="true" />
                <span>Users</span>
              </Link>
              <Link className={isRolesActive ? "sidebar-link active" : "sidebar-link"} href="/admin/roles" onClick={() => setMobileOpen(false)}>
                <ShieldCheck size={19} aria-hidden="true" />
                <span>Roles &amp; Access</span>
              </Link>
            </>
          )}
          <Link className={isSettingsActive ? "sidebar-link active" : "sidebar-link"} href="/settings" onClick={() => setMobileOpen(false)}>
            <Settings size={19} aria-hidden="true" />
            <span>Settings</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-help" type="button">
            <CircleHelp size={18} aria-hidden="true" />
            <span>Help &amp; Support</span>
            <span aria-hidden="true">↗</span>
          </button>
          <div className="sidebar-version">
            <span>v1.0.0</span>
            <ChevronsLeft size={16} aria-hidden="true" />
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <button className="sidebar-backdrop" type="button" aria-label="Dismiss navigation drawer" onClick={() => setMobileOpen(false)} />
      )}

      <button
        className={`sidebar-edge-toggle${sidebarCollapsed ? " collapsed" : ""}${mobileOpen ? " drawer-open" : ""}`}
        type="button"
        aria-label={compactLayout
          ? mobileOpen ? "Close navigation drawer" : "Open navigation drawer"
          : sidebarCollapsed ? "Open navigation" : "Close navigation"}
        onClick={() => {
          if (compactLayout) setMobileOpen((current) => !current);
          else toggleDesktopSidebar();
        }}
      >
        {compactLayout
          ? mobileOpen ? <ChevronsLeft size={18} /> : <ChevronsRight size={18} />
          : sidebarCollapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
      </button>

      <header className="app-topbar">
        <div className="topbar-left">
          <button
            className="mobile-menu"
            type="button"
            aria-controls="application-sidebar"
            aria-expanded={compactLayout ? mobileOpen : !sidebarCollapsed}
            aria-label={compactLayout
              ? mobileOpen ? "Close navigation" : "Open navigation"
              : sidebarCollapsed ? "Open navigation" : "Close navigation"}
            onClick={() => {
              if (compactLayout) setMobileOpen((current) => !current);
              else toggleDesktopSidebar();
            }}
          >
            <span className="hamburger-icon" aria-hidden="true"><i /><i /><i /></span>
          </button>
          <span className="mobile-brand-mark" aria-hidden="true">SJ</span>
          <div className="workspace-name">
            <Layers3 size={17} aria-hidden="true" />
            <span>SJIOA2 Workspace</span>
            <ChevronDown size={15} aria-hidden="true" />
          </div>
          <span className="mobile-workspace-label">SJIOA2 Workspace</span>
        </div>

        <div className="topbar-actions">
          <form className="global-search" role="search" onSubmit={handleSearch}>
            <Search size={17} aria-hidden="true" />
            <label className="sr-only" htmlFor="global-search">Search modules, users, settings</label>
            <input
              id="global-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search modules, users, settings..."
            />
            <kbd>Ctrl+K</kbd>
          </form>

          <button className="topbar-help" type="button" aria-label="Help">
            <CircleHelp size={19} />
          </button>

          <div className="profile-menu-wrap" ref={profileRef}>
            <button
              ref={profileButtonRef}
              className="avatar-button"
              type="button"
              aria-label={user.displayName ? `Open account menu for ${user.displayName}` : "Open account menu"}
              aria-haspopup="menu"
              aria-expanded={profileOpen}
              onClick={() => setProfileOpen((current) => !current)}
            >
              <span className="avatar" aria-hidden="true">{initials(user.displayName)}</span>
              <ChevronDown className="avatar-chevron" size={16} aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="profile-popover" role="menu" aria-label="User profile">
                <div className="profile-summary">
                  <strong>{user.displayName || "SJIOA2 user"}</strong>
                  <span>{user.email || "Email unavailable"}</span>
                  <span className="profile-roles">
                    {roles.length ? roles.map((role) => role.replaceAll("_", " ")).join(" · ") : "Role unavailable"}
                  </span>
                </div>
                <div className="profile-menu-actions">
                  <Link role="menuitem" href="/profile" onClick={() => setProfileOpen(false)}>
                    <UserRound size={18} aria-hidden="true" /> My Profile
                  </Link>
                  <Link role="menuitem" href="/settings" onClick={() => setProfileOpen(false)}>
                    <Settings size={18} aria-hidden="true" /> Settings
                  </Link>
                  <Link role="menuitem" href="/settings" onClick={() => setProfileOpen(false)}>
                    <Moon size={18} aria-hidden="true" /> Theme
                    <span className="theme-menu-value">{user.theme || "system"} ›</span>
                  </Link>
                  <button role="menuitem" type="button" onClick={() => void handleLogout()} disabled={signingOut}>
                    <LogOut size={18} aria-hidden="true" />
                    {signingOut ? "Signing out…" : "Sign Out"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
