import { AuthProvider } from "../context/AuthContext";
import Script from "next/script";
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      {/* Razorpay Checkout Script */}
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />

      <div className="page-shell">
        <header className="border-b border-slate-800/80 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950/90">
          <div className="page-container flex items-center justify-between py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500 text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/40">
                OM
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight">
                  OTT Manager
                </p>
                <p className="text-xs text-slate-400">
                  Smart subscription optimizer
                </p>
              </div>
            </div>
            <p className="hidden text-xs font-medium text-slate-400 sm:block">
              Designed for clarity, built for control.
            </p>
          </div>
        </header>

        <main className="page-main">
          <div className="page-container">
            <Component {...pageProps} />
          </div>
        </main>

        <footer className="border-t border-slate-900/80 bg-slate-950/90">
          <div className="page-container flex flex-col items-center justify-between gap-3 py-4 text-xs text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} OTT Manager. All rights reserved.</p>
            <p className="flex gap-3">
              <span className="hidden sm:inline">Privacy-first. No spam.</span>
              <span className="h-1 w-1 rounded-full bg-slate-600 sm:hidden" />
              <span>Made for subscription heavy users.</span>
            </p>
          </div>
        </footer>
      </div>
    </AuthProvider>
  );
}

