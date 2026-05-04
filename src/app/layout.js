import { AuthProvider } from "./Providers";
import "./globals.css";

export const metadata = {
  title: "Modern Auth System",
  description: "Next.js + MongoDB Auth with Glassmorphism",
};

/**
 * Root Layout
 * All pages will be wrapped by this layout.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
