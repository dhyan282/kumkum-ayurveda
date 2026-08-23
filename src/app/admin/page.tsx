import { AdminDashboard } from "@/components/AdminDashboard";
import { AdminLogin } from "@/components/AdminLogin";
import { isAdmin } from "@/lib/auth";
import { getBookings } from "@/lib/bookings";

/** Reads the cookie on every request, so this page is never cached. */
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function AdminPage() {
  if (!isAdmin()) return <AdminLogin />;

  const bookings = await getBookings();
  return <AdminDashboard bookings={bookings} />;
}
