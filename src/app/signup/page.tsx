"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import Link from "next/link";

export default function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Registration successful! Check your email for confirmation.");
    }

    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f1eb] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-center text-3xl font-semibold text-[#493126]">
          Join Glowpoint
        </h1>

        <p className="mb-8 text-center text-sm text-[#806b60]">
          Create an account for a more personal beauty experience.
        </p>

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-[#493126]">
              Full name
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-[#e5d5ca] text-[#493126] p-3 outline-none focus:border-[#805744]"
            />
          </div>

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
              className="w-full rounded-xl border border-[#e5d5ca] text-[#493126] p-3 outline-none focus:border-[#805744]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-[#493126]">
              Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full rounded-xl border border-[#e5d5ca] text-[#493126] p-3 outline-none focus:border-[#805744]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#805744] py-3 font-medium text-white transition hover:bg-[#694532] disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center text-sm text-[#805744]">{message}</p>
        )}

        <p className="mt-6 text-center text-sm text-[#806b60]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#805744]">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
