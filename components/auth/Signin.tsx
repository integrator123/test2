"use client";

import { useState, useEffect } from "react";
import { redirect, useRouter } from "next/navigation";
import { useAuth } from "@/lib/authcontext";
import { Eye, EyeOff } from "lucide-react";

export default function AuthForm() {
  const { login, loading, user } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Redirect after login based on role
  useEffect(() => {
    if (!user) return;

    if(user){
      redirect('/');
    }
  }, [user, router]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    login(username, password);
  };

  return (
    <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-lg border border-slate-200 px-8 py-10">
      {/* Title */}
      <h1 className="text-2xl font-semibold text-slate-800 text-center">
        Sign in
      </h1>

      {/* Subtitle */}
      <p className="mt-2 text-sm text-slate-500 text-center">
        Use your employee credentials to continue
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Employee ID */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-600">Employee ID</label>
          <input
            type="text"
            placeholder="Enter your employee ID"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-11 px-3 rounded-md border border-slate-300 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-600">Password</label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 px-3 rounded-md border border-slate-300 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 w-full pr-10"
            />

            {/* Eye Icon Toggle */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-2 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
