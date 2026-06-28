"use client";

import { useActionState } from "react";
import { signInWithEmail } from "@/services/auth";
import Link from "next/link";

const initialState = { error: null };

export default function SignInPage() {
  const [state, formAction, pending] = useActionState(signInWithEmail, initialState);

  return (
    <div className="auth-page">
      <form action={formAction} className="auth-form">
        <h1>Login</h1>
        {state?.error && <p className="auth-error">{state.error}</p>}
        <input id="email" name="email" placeholder="example@email.com" type="email" />
        <input id="password" name="password" placeholder="Password" minLength={8} type="password" />
        <button type="submit" disabled={pending}>
          {pending ? "Signing in..." : "Sign In"}
        </button>
        <p className="auth-link">
          Don't have an account? <Link href="/sign-up">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}
