import type { ReactNode } from "react";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="auth-layout">
      <main className="auth-main">
        <div className="auth-content">{children}</div>
      </main>
      <aside className="auth-panel" aria-label="TaskFlow introduction">
        <p>Set up once, then get to work.</p>
      </aside>
    </div>
  );
}