"use client";
import { useActionState } from "react";
import { Lock } from "lucide-react";
import { loginAction, type LoginState } from "../actions/auth";

export default function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(loginAction, {});
  return (
    <form action={action} className="card space-y-4 p-6">
      <label className="block">
        <span className="mb-1.5 block text-xs text-muted">Email</span>
        <input name="email" type="email" required autoComplete="username" maxLength={254} className="input" />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-xs text-muted">Password</span>
        <input name="password" type="password" required autoComplete="current-password" maxLength={128} className="input" />
      </label>
      {state.error && (
        <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-500">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn-primary w-full">
        <Lock size={14} /> {pending ? "Verifying…" : "Sign in"}
      </button>
    </form>
  );
}
