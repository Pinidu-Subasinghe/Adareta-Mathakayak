"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  Loader2,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
      });

      if (result.error) {
        setError("Invalid email or password. Please verify your credentials.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError(
        "Unable to sign in. Ensure Neon DATABASE_URL is configured and schema is pushed."
      );
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#fff9fb] via-[#f9edf2] to-[#f4e4eb] px-4 py-12 text-[#261019]">
      <div className="w-full max-w-md rounded-3xl border border-[#e3d3da] bg-white p-7 shadow-xl shadow-[#6b1031]/10 sm:p-8">
        <div className="mb-7 text-center">
          <div className="velvet-gradient mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-[#fff5e1] shadow-md">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#350d1c]">
            Admin Control Panel
          </h1>
          <p className="mt-1 text-sm text-[#744b5c]">
            Adareta Mathakayak — Authorized Organizers Only
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-[#351120]"
            >
              Admin Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@adaretamathakayak.lk"
              className="w-full rounded-xl border border-[#d9c8d0] bg-white px-4 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-[#351120]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={12}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl border border-[#d9c8d0] bg-white px-4 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="velvet-button flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition active:scale-95 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            {loading ? "Authenticating..." : "Sign In Securely"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#efe4e9] pt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c1438] transition hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Public Concert Website
          </Link>
        </div>
      </div>
    </div>
  );
}
