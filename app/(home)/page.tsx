"use client";

import Navbar from "@/components/homepage/Navbar/Navbar";
import { useAuth } from "@/lib/authcontext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function UserInfoPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/signin"); // or "/" if your homepage is public
    }
  }, [user, loading, router]);

  if (loading || !user) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />

      <div className="w-full h-screen flex justify-center items-center">
        This is a homepage
      </div>
    </div>
  );
}
