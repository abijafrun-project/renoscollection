import Link from "next/link";
import { getAuthenticatedUser } from "@/lib/auth/session";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard",
};

export default async function AdminPage() {
  const user = await getAuthenticatedUser();

  if (!user || user.role !== "admin") {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-5">
        <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
          RESTRICTED ACCESS
        </p>
        <h1 className="font-serif text-3xl text-charcoal">Administrator Sign-In Required</h1>
        <p className="text-sm text-charcoal/75">
          Only authorised RENOS Dubai administrators can access store analytics, inventory,
          orders, and UAE shipping configuration.
        </p>
        <Link
          href="/auth/login"
          className="inline-block px-7 py-3 bg-charcoal text-ivory text-xs tracking-[0.16em] uppercase"
        >
          Sign In as Administrator
        </Link>
      </div>
    );
  }

  return <AdminDashboardClient />;
}
