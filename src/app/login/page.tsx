"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f1eb] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-center text-3xl font-semibold text-[#493126]">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-sm text-[#806b60]">
          Log in to your Glowpoint account.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#493126]">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#e5d5ca] p-3 text-gray-900 outline-none focus:border-[#805744]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#493126]">
              Password
            </label>

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              className="w-full rounded-xl border border-[#e5d5ca] p-3 text-gray-900 outline-none focus:border-[#805744]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#805744] py-3 font-medium text-white transition hover:bg-[#694532] disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center text-sm text-red-600">{message}</p>
        )}

        <p className="mt-6 text-center text-sm text-[#806b60]">
          Don't have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#805744]">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
