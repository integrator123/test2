"use client";

import { useAuth } from "@/lib/authcontext";
import { ROLES } from "@/lib/roles";
import { redirect } from "next/navigation";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) redirect("/");

  // Check if user has ADMIN role
  if (!user.roles.includes(ROLES.ADMIN)) {
    // redirect to their first role's dashboard (or fallback)
    redirect(`/`);
  }

  return (
    <div>
      {/* Admin Navbar */}
      {children}
    </div>
  );
}
