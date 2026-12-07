"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, AlertCircle, Loader2, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const resp = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }

      const safeRedirect =
        nextPath.startsWith("/admin") && !nextPath.startsWith("//")
          ? nextPath
          : "/admin";
      router.push(safeRedirect);
      router.refresh();
    } catch {
      setError("Network error while contacting authentication server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-navy-architectural flex flex-col justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-block">
            <BrandLogo variant="dark" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            Restricted Executive Administration
          </p>
        </div>

        <div className="rounded-sm border border-gold-500/35 bg-white p-8 shadow-2xl">
          <div className="mb-6 flex items-center gap-3 border-b border-ivory-200 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-navy-950">
                Administrator Sign In
              </h1>
              <p className="text-xs text-slate-500">
                Role-based access control & audit logging active
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-800"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
              >
                Corporate Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@eliette..."
                className="mt-1.5 w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-navy-900"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-slate-300 px-3.5 py-2.5 text-sm text-navy-950 focus:border-gold-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-navy-950 px-5 py-3 text-sm font-semibold text-white border border-gold-500/40 hover:bg-navy-800 disabled:opacity-60 transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-gold-400" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Authenticate & Enter Portal</span>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory-100/75 hover:text-gold-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-navy-950" />}>
      <LoginFormInner />
    </Suspense>
  );
}
