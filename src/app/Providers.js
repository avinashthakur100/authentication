"use client";

import { SessionProvider } from "next-auth/react";

/**
 * AuthProvider component
 * Wraps the application with NextAuth SessionProvider.
 * This allows all client components to use the useSession() hook.
 */
export function AuthProvider({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
