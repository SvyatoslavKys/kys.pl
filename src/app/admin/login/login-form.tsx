"use client";

import { useActionState } from "react";

import { loginAction } from "@/app/admin/actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, { error: null });

  return (
    <form action={formAction} className="mt-8 space-y-5">
      <label className="block space-y-2 text-sm font-bold">
        <span>Hasło administratora</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          maxLength={200}
          autoFocus
          className="min-h-12 w-full rounded-xl border border-ink/15 bg-white px-4 outline-none transition focus:border-cobalt focus:ring-4 focus:ring-cobalt/10"
        />
      </label>

      <button
        type="submit"
        disabled={pending}
        className="min-h-12 w-full rounded-xl bg-ink px-5 text-sm font-black text-white transition hover:bg-cobalt disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Logowanie…" : "Zaloguj się"}
      </button>

      {state.error ? (
        <p role="alert" className="rounded-xl bg-[#ffe1dc] px-4 py-3 text-sm font-semibold text-[#7d2114]">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
