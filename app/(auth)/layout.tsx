import type { Metadata } from 'next';

// Sign in and sign up pages: useful only from the landing, never as a search result.
export const metadata: Metadata = { robots: { index: false, follow: true } };

// Auth layout — no sidebar, just full-bleed screen.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
