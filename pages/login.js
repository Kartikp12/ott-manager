import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../lib/firebase";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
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
            Welcome back
          </p>
          <h1 className="text-xl font-semibold tracking-tight">Log in</h1>
          <p className="text-xs text-slate-400">
            Access your subscription analytics and billing history.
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
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <button onClick={login} className="btn-primary w-full">
          Log in
        </button>

        {/* ===== SIGN UP LINK ===== */}
        <p className="text-center text-xs text-slate-400">
          Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/signup")}
            className="font-semibold text-emerald-300 underline-offset-4 hover:underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}
