"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { login, isAuthenticated } from "@/lib/auth";
import Logo from "@/components/ui/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/portal/dashboard");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      setSuccess(true);
      setTimeout(() => {
        router.push("/portal/dashboard");
        // Force a refresh to update navbar
        window.location.reload();
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-cover bg-center relative"
         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop')" }}>
      {/* Dark Overlay for background */}
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" />

      <div className="glass-card w-full max-w-md p-8 md:p-12 mx-4 relative z-10 border border-white/20">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-6">
            <Logo className="h-12 w-auto mx-auto" />
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Client Portal</h1>
          <p className="text-white/70">Secure login for project tracking and documents.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center text-red-200 text-sm animate-shake">
            <AlertCircle size={18} className="mr-3 shrink-0" />
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center text-green-200 text-sm">
            <CheckCircle2 size={18} className="mr-3 shrink-0" />
            Login successful! Redirecting...
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-bold text-white mb-2">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading || success}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:bg-white/20 focus:ring-2 focus:ring-accent outline-none transition-all text-white placeholder:text-white/40 disabled:opacity-50"
              placeholder="client@exoduz.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-white mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading || success}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:bg-white/20 focus:ring-2 focus:ring-accent outline-none transition-all text-white placeholder:text-white/40 disabled:opacity-50"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-accent hover:bg-accent-hover text-white py-4 rounded-xl flex items-center justify-center font-bold shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 size={20} className="mr-2 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="mt-10 text-center space-y-4">
          <p className="text-[10px] text-white/60 bg-white/5 py-3 rounded-lg border border-white/10 uppercase tracking-widest font-bold">
            Demo: client@exoduz.com / demo123
          </p>
          <p className="text-sm text-white/70">
            Forgot password? <Link href="/contact" className="text-accent font-semibold hover:underline">Contact Support</Link>
          </p>
          <Link href="/" className="block text-sm text-white/90 font-medium hover:text-accent transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
