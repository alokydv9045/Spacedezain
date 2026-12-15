"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { NodeXLogo } from "@/components/shared/NodeXLogo";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.message || "Invalid credentials");
        return;
      }
      toast.success("Welcome back to Gray Ladder Control Panel");
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center bg-[var(--bg-stone)]/55 px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[var(--border-stone)] bg-[var(--bg-offwhite)] p-7 sm:p-9 shadow-xl space-y-6">
        <div className="space-y-3 text-center">
          <div className="flex justify-center">
            <NodeXLogo tone="dark" />
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-stone)] px-3 py-1 text-[11px] font-semibold text-[var(--accent-brass)]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Protected Admin Access
          </div>
          <h1 className="font-editorial text-3xl font-bold text-[var(--text-charcoal)]">
            Control Panel Sign In
          </h1>
          <p className="text-xs text-[var(--text-ladder-grey)]">
            Enter your authorized Admin ID and password to manage leads &amp; operations.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1.5">
              Admin ID
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter Admin ID"
              autoComplete="username"
              required
              className="w-full rounded-xl border border-[var(--border-stone)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[var(--text-charcoal)] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-[var(--border-stone)] bg-white pl-3.5 pr-10 py-2.5 text-sm focus:border-[var(--accent-brass)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-2.5 text-[var(--text-ladder-grey)] hover:text-[var(--text-charcoal)] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" variant="charcoal" size="lg" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Verifying...
              </>
            ) : (
              <>
                <Lock className="h-4 w-4 text-[var(--accent-brass)]" /> Sign In to Admin Panel
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
