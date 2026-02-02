"use client";

import { useAuth } from "@/lib/authcontext";
import { ROLES } from "@/lib/roles";
import { redirect } from "next/navigation";

export default function UserLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading } = useAuth();

  if (loading) return null;
  if (!user) redirect("/auth/signin");

  // Check if user has USER role
  if (!user.roles.includes(ROLES.USER)) {
    // redirect to their first role's dashboard (or fallback)
    redirect(`/`);
  }

  return <div>{children}</div>;
}
