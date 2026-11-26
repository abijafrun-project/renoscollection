"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useStore();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+971 ");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to create account.");
        return;
      }
      await refreshUser();
      router.push("/account");
    } catch {
      setError("Registration failed.");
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
          <h1 className="font-serif text-3xl text-charcoal">Create Account</h1>
          <p className="text-xs text-charcoal/70">
            Save UAE delivery addresses and track your orders effortlessly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
              Email Address *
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
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
              UAE Mobile (+971 5x xxx xxxx)
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-beige px-3.5 py-2.5 text-sm bg-ivory/40"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-charcoal/75 mb-1.5">
              Password (min. 8 characters) *
            </label>
            <input
              type="password"
              required
              minLength={8}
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
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="border-t border-beige pt-4 text-center text-xs text-charcoal/75">
          Already registered?{" "}
          <Link href="/auth/login" className="text-charcoal underline font-medium">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
