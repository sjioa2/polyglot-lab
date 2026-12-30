"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Landmark, Layers3, Settings, ShieldCheck, UserPlus, UsersRound, Zap } from "lucide-react";
import { RouteGate } from "@/components/route-gate";
import { useAuth } from "@/components/auth-provider";

function ManageContent() {
  const { user } = useAuth();
  const isSuperAdmin = user?.roles?.includes("SUPER_ADMIN");
  const modules = [
    {
      title: "User Module",
      description: "Create, update, deactivate, and assign roles to users.",
      href: "/admin/users",
      icon: UsersRound,
      badge: "Available",
      available: isSuperAdmin,
    },
    {
      title: "Finance Module",
      description: "Track budgets, expenses, approvals, and financial reports.",
      href: null,
      icon: Landmark,
      badge: "Coming Soon",
      available: false,
    },
    {
      title: "Project Module",
      description: "Organize workspaces, projects, tasks, and delivery plans.",
      href: null,
      icon: BarChart3,
      badge: "Coming Soon",
      available: false,
    },
  ];

  return (
    <main className="dashboard-wrap manage-page">
      <section className="workspace-hero">
        <div>
          <h1>Welcome back, <span>{user?.displayName || "SJIOA2 User"}</span> <b aria-hidden="true">👋</b></h1>
          <p>Manage your organization, users, finance, and projects from a single workspace.</p>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <div className="browser-window">
            <div className="browser-dots"><i /><i /><i /></div>
            <div className="browser-grid"><span /><span /><span /><span /></div>
          </div>
          <div className="hero-cursor">➤</div>
        </div>
      </section>

      <div className="module-section-heading">
        <span className="module-heading-icon"><Layers3 size={20} /></span>
        <div>
          <h2>Manage Modules</h2>
          <p>Access and manage different modules in SJIOA2.</p>
        </div>
      </div>

      <div className="module-grid">
        {modules.map((module) => {
          const Icon = module.icon;
          const content = (
            <>
              <div className="module-card-top">
                <span className="module-icon" aria-hidden="true"><Icon size={20} /></span>
                <span className={`module-status${module.available ? " available" : ""}`}>{module.badge}</span>
              </div>
              <div>
                <h2>{module.title}</h2>
                <p>{module.description}</p>
              </div>
              {module.available ? (
                <span className="module-action">Open module <ArrowRight size={16} /></span>
              ) : (
                <span className="module-action module-action-disabled">Coming soon</span>
              )}
            </>
          );
          return module.available && module.href ? (
            <Link className="module-card" href={module.href} key={module.title}>{content}</Link>
          ) : (
            <article className="module-card module-card-disabled" key={module.title} aria-label={`${module.title} coming soon`}>{content}</article>
          );
        })}
      </div>

      <section className="quick-actions-section" aria-labelledby="quick-actions-title">
        <div className="quick-actions-card">
          <div className="quick-actions-heading">
            <Zap size={20} aria-hidden="true" />
            <div>
              <h2 id="quick-actions-title">Quick Actions</h2>
              <p>Common tasks to get started quickly.</p>
            </div>
          </div>
          <div className="quick-actions-grid">
            {isSuperAdmin && (
              <>
                <Link href="/admin/users"><UserPlus size={19} /><strong>Add User</strong></Link>
                <Link href="/admin/roles"><ShieldCheck size={19} /><strong>Manage Roles</strong></Link>
              </>
            )}
            <Link href="/settings"><Settings size={19} /><strong>System Settings</strong></Link>
          </div>
        </div>
        <aside className="get-more-card">
          <div>
            <p className="get-more-icon"><Zap size={20} /></p>
            <h2>Get more from SJIOA2</h2>
            <p>Set up your modules, manage users and roles, and configure system preferences.</p>
            <Link className="get-more-button" href="/settings">Go to Settings <ArrowRight size={16} /></Link>
          </div>
          <div className="get-more-art" aria-hidden="true"><span>✓</span><span /><span>✓</span><span /></div>
        </aside>
      </section>
    </main>
  );
}

export default function ManagePage() {
  return <RouteGate mode="protected"><ManageContent /></RouteGate>;
}
