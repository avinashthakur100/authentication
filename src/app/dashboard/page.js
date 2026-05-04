"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // If session is loading, show a loader
  // If no session exists, redirect to login
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex-center">
        <div className="animate-fade-in" style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>
          Loading your dashboard...
        </div>
      </div>
    );
  }

  // If we reach here, the user is authenticated
  return (
    <div>
      {/* Navigation Bar */}
      <nav>
        <div className="logo">AUTH_DASH</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <span style={{ color: '#94a3b8' }}>{session?.user?.email}</span>
          <button 
            onClick={() => signOut({ callbackUrl: "/" })} 
            style={{ width: 'auto', padding: '0.5rem 1rem', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid #ef4444' }}
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="container">
        <div className="animate-fade-in" style={{ marginTop: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Hello, <span style={{ color: 'var(--primary)' }}>{session?.name || "User"}</span>!
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '1.125rem' }}>
            Welcome to your secure dashboard. This page is protected by authentication.
          </p>

          <div className="dashboard-grid">
            <div className="glass-card stat-card">
              <div style={{ color: '#94a3b8' }}>Total Projects</div>
              <div className="stat-value">12</div>
              <div style={{ fontSize: '0.875rem', color: '#10b981' }}>+2 this month</div>
            </div>

            <div className="glass-card stat-card">
              <div style={{ color: '#94a3b8' }}>Account Security</div>
              <div className="stat-value" style={{ color: '#10b981' }}>High</div>
              <div style={{ fontSize: '0.875rem' }}>MFA Enabled</div>
            </div>

            <div className="glass-card stat-card">
              <div style={{ color: '#94a3b8' }}>Last Login</div>
              <div className="stat-value" style={{ fontSize: '1.5rem' }}>
                {new Date().toLocaleDateString()}
              </div>
              <div style={{ fontSize: '0.875rem' }}>From Mumbai, India</div>
            </div>
          </div>

          <div className="glass-card" style={{ marginTop: '3rem', padding: '2rem' }}>
            <h3>System Status</h3>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Database Connection</span>
                <span style={{ color: '#10b981' }}>● Online</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>API Services</span>
                <span style={{ color: '#10b981' }}>● Healthy</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Auth Provider</span>
                <span style={{ color: '#10b981' }}>● Active</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
