"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to send reset instructions.");
      } else {
        setMessage(data.message);
      }
    } catch {
      setError("Network error while requesting password reset.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto px-4 py-16 lg:py-24">
      <div className="border border-beige bg-white p-8 space-y-6">
        <div className="text-center space-y-1.5">
          <p className="text-[11px] tracking-[0.2em] uppercase text-gold-dark">
            ACCOUNT RECOVERY
          </p>
          <h1 className="font-serif text-3xl text-charcoal">Reset Password</h1>
          <p className="text-xs text-charcoal/70">
            Enter your email to receive a secure password reset link.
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

          {message && <p className="text-xs text-emerald-800">{message}</p>}
          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-charcoal text-ivory text-xs tracking-[0.18em] uppercase hover:bg-gold-dark transition-colors disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="border-t border-beige pt-4 text-center text-xs">
          <Link href="/auth/login" className="text-charcoal underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
