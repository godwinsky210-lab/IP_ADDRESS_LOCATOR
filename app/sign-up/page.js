import { signUpWithEmail } from "@/services/auth";
import Link from "next/link";

export default async function SignUpPage() {
  return (
    <div className="auth-page">
      <form action={signUpWithEmail} className="auth-form">
        <h1>Create Account</h1>
        <input id="email" name="email" placeholder="example@email.com" type="email" />
        <input id="password" name="password" placeholder="Password" minLength={8} type="password" />
        <input id="name" name="name" placeholder="John Doe" type="text" />
        <button type="submit">Sign up</button>
        <p className="auth-link">
          Already have an account? <Link href="/sign-in">Sign In</Link>
        </p>
      </form>
    </div>
  );
}
