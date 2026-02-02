import AuthSignInForm from "@/components/auth/Signin";

export default function LoginPage() {
  return (
    <main className="min-h-screen grid grid-cols-1 md:grid-cols-2 font-system">
      
      {/* LEFT — Branding / Glow Side */}
      <div
        className="
          relative hidden md:flex flex-col justify-center px-12
          bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600
        "
      >
        {/* Glow overlay (softened) */}
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 max-w-md">
          {/* Logo */}
          <div className="mb-6 h-14 w-14 rounded-xl bg-white flex items-center justify-center
                          text-indigo-600 font-bold text-xl shadow-md">
            ORG
          </div>

          {/* Org Name */}
          <h1 className="text-3xl font-semibold text-white leading-tight">
            Organisation Name
          </h1>

          <p className="mt-3 text-white/80 text-base">
            Centralized access to internal applications and services.
          </p>

          {/* Divider */}
          <div className="mt-8 h-px w-24 bg-white/30" />

          <p className="mt-6 text-sm text-white/70">
            Secure • Reliable • Enterprise-grade
          </p>
        </div>
      </div>

      {/* RIGHT — Login Form */}
      <div className="flex items-center justify-center bg-slate-50">
        <div className="w-full max-w-md px-6">
          
          {/* Mobile logo */}
          <div className="mb-6 text-center md:hidden">
            <h1 className="text-2xl font-semibold text-slate-800">
              Organisation Name
            </h1>
          </div>

          {/* Card */}
          <div className="
            rounded-2xl bg-white
            shadow-xl border border-slate-200
          ">
            <AuthSignInForm />
          </div>

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-slate-500">
            © 2026 Organisation Name
          </p>
        </div>
      </div>

    </main>
  );
}
