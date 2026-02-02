"use client";

import { useAuth } from "@/lib/authcontext";
import { ROLES } from "@/lib/roles";
import { redirect } from "next/navigation";

export default function DdoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) redirect("/login");

  // Check if user has DDO role
  if (!user.roles.includes(ROLES.DDO)) {
    // redirect to their first role's dashboard (or fallback)
    redirect(`/`);
  }

  return <div>{children}</div>;
}
