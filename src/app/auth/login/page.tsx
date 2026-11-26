"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }
      await refreshUser();
      router.push(data.user?.role === "admin" ? "/admin" : "/account");
    } catch {
      setError("Unable to sign in right now.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16 lg:py-24">
      <div className="border border-beige bg-white p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
            MAISON RENOS
          </p>
          <h1 className="font-serif text-3xl text-charcoal">Client Sign In</h1>
          <p className="text-xs text-charcoal/70">
            Access your orders, UAE addresses, and saved wishlist.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs uppercase tracking-wider text-charcoal/75">
                Password
              </label>
              <Link
                href="/auth/forgot-password"
                className="text-xs text-gold-dark hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
            />
          </div>

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="border-t border-beige pt-4 text-center text-xs text-charcoal/75 space-y-2">
          <p>
            New to RENOS Dubai?{" "}
            <Link href="/auth/register" className="text-charcoal underline font-medium">
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
