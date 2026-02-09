import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/router";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="relative w-full max-w-md space-y-6 rounded-2xl border border-slate-800/80 bg-slate-950/90 px-6 py-7 shadow-2xl shadow-black/50">

        {/* ===== HOME BUTTON ===== */}
        <button
          type="button"
          onClick={() => router.push("/")}
          className="absolute right-4 top-4 text-xs font-semibold text-slate-400 hover:text-emerald-300 transition"
        >
          Home
        </button>

        <div className="space-y-1 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            Get started in minutes
          </p>
          <h1 className="text-xl font-semibold tracking-tight">
            Create an account
          </h1>
          <p className="text-xs text-slate-400">
            We&apos;ll help you understand and optimize every OTT rupee.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="input"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button onClick={signup} className="btn-primary w-full">
          Create account
        </button>

        {/* ===== LOGIN LINK ===== */}
        <p className="text-center text-xs text-slate-400">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="font-semibold text-emerald-300 underline-offset-4 hover:underline"
          >
            Log in
          </button>
        </p>
      </div>
    </div>
  );
}
