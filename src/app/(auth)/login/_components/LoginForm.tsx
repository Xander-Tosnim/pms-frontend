"use client";

import { useActionState, useState } from "react";
import { signInWithEmail } from "../actions";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function Login() {
  const searchParams = useSearchParams();
  const [state, formAction, isPending] = useActionState(signInWithEmail, null);
  const [email, setEmail] = useState(() => searchParams.get("email") ?? "");

  return (
    <form
      action={formAction}
      className="flex flex-col gap-3 min-h-screen items-center justify-center bg-black"
    >
      <div className="w-sm">
        <h1 className="mt-10 text-center text-2xl/9 font-bold text-white">
          Sign in to your account
        </h1>
      </div>

      <div className="flex flex-col gap-1.5 w-sm">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-100"
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="john@my-company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="block rounded-md w-full bg-white/5 px-2 py-1.5 placeholder:text-gray-500 text-white outline-1 outline-white/10  focus:outline-gray-200"
        />
      </div>

      <div className="flex flex-col gap-1.5 w-sm">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-100"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="*****"
          className="block rounded-md w-full bg-white/5 px-2 py-1.5 placeholder:text-gray-500 text-white outline-1 outline-white/10  focus:outline-gray-200"
        />
      </div>

      <div>
        <label>
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="cursor-pointer underline hover:no-underline"
          >
            Create Account
          </Link>
        </label>
      </div>

      {state?.error && (
        <div className="rounded-md px-3 py-2 text-sm text-red-500">
          {state.error}
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="border-2 flex w-sm justify-center mt-1 rounded-md cursor-pointer transition-all duration-300 rounded-t-2xl hover:rounded-b-2xl bg-black px-3 py-1.5 text-sm/6 font-semibold text-white hover:border-black hover:text-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-black disabled:hover:text-white disabled:hover:border-white"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
      <Link
        href="/"
        className="flex w-sm justify-center rounded-md rounded-b-2xl hover:rounded-t-2xl transition-all duration-500 border-2 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-white hover:text-black hover:border-black"
      >
        Home Page
      </Link>
    </form>
  );
}
