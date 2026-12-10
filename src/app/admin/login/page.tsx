"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock, ArrowLeft } from "lucide-react";
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not sign in right now."
      );
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-[#E6E1D6] bg-white p-8 shadow-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777] hover:text-[#E87524]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Furnico Website
        </Link>

        <div className="mt-6 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F5F0] text-[#E87524]">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
              Furnico Admin
            </p>
            <h1 className="font-serif text-2xl text-[#242424]">
              Showroom Portal Sign In
            </h1>
          </div>
        </div>

        {!configured ? (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
            <p className="font-semibold">Supabase Not Connected Yet</p>
            <p className="mt-1">
              Set <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
              and <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> in{" "}
              <code className="font-mono">.env.local</code>, run the migrations
              in <code className="font-mono">supabase/migrations/</code>, and
              register your admin account in <code className="font-mono">admin_users</code>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="adm-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
              >
                Admin Email
              </label>
              <input
                id="adm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@furnico.in"
                className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="adm-pass"
                className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
              >
                Password
              </label>
              <input
                id="adm-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#242424] py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#E87524] disabled:opacity-60"
            >
              {loading ? "Signing In..." : "Sign In to Dashboard"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
