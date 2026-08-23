import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bookings",
  robots: { index: false, follow: false, nocache: true },
};

/** Deliberately chrome-free: no site header, no footer, nothing indexable. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-shell">{children}</div>;
}
