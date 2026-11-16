"use client";

import { useEffect, useState } from "react";
import { checkAuth, login } from "@/lib/api/auth.functions";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    checkAuth().then(({ authenticated }) => setAuthed(authenticated));
  }, []);

  if (authed === null) return null;
  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="w-full max-w-sm rounded-lg border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="mb-2 font-serif text-2xl font-semibold">Admin Login</h1>
          <p className="mb-6 text-sm text-gray-500">Enter the admin password to continue.</p>
          <AdminLoginForm onSuccess={() => setAuthed(true)} />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

function AdminLoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login({ data: { password } });
    setLoading(false);
    if (result.success) {
      onSuccess();
    } else {
      setError("Invalid password");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        autoFocus
        className="w-full rounded border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-foreground"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded bg-foreground py-2.5 text-sm font-semibold text-white hover:bg-foreground/90 disabled:opacity-50"
      >
        {loading ? "Logging in..." : "Login"}
      </button>
    </form>
  );
}
