import Link from "next/link";

export default function Home() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
      <section className="space-y-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 shadow-sm shadow-emerald-500/30">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Live insights into your OTT spend
        </div>

        <div className="space-y-4">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Take control of your{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-sky-400 bg-clip-text text-transparent">
              streaming subscriptions
            </span>
            .
          </h1>
          <p className="max-w-xl text-sm text-slate-300 sm:text-base">
            OTT Manager analyzes all your subscriptions, highlights waste, and
            shows exactly how much you can save every month without losing the
            shows you actually watch.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/signup" className="btn-primary">
            Get started – it&apos;s free
          </Link>
          <Link href="/login" className="btn-secondary">
            Log in to your dashboard
          </Link>
          <p className="w-full text-xs text-slate-400 sm:w-auto">
            No cards stored. We only optimize what you already pay.
          </p>
        </div>

        <dl className="grid gap-4 text-xs text-slate-300 sm:grid-cols-3 sm:text-sm">
          <div className="card-muted px-4 py-3">
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Monthly overview
            </dt>
            <dd className="mt-1 text-base font-semibold text-emerald-300">
              360° spend view
            </dd>
          </div>
          <div className="card-muted px-4 py-3">
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Smart reminders
            </dt>
            <dd className="mt-1 text-base font-semibold text-emerald-300">
              No more surprise renewals
            </dd>
          </div>
          <div className="card-muted px-4 py-3">
            <dt className="text-[11px] uppercase tracking-[0.14em] text-slate-400">
              Optimization
            </dt>
            <dd className="mt-1 text-base font-semibold text-emerald-300">
              See savings instantly
            </dd>
          </div>
        </dl>
      </section>

      <section className="card-muted relative overflow-hidden">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />

        <div className="relative space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                Preview
              </p>
              <p className="text-sm font-medium text-slate-100">
                Your OTT spend snapshot
              </p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-medium text-emerald-300">
              Optimized view
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 shadow-inner shadow-black/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  Current monthly
                </p>
                <p className="text-lg font-semibold text-slate-50">₹2,450</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  Optimized
                </p>
                <p className="text-lg font-semibold text-emerald-400">₹1,320</p>
              </div>
            </div>

            <div className="mt-4 h-2 w-full rounded-full bg-slate-800">
              <div className="h-2 w-1/2 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400" />
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
              <span>46% less wasted spend</span>
              <span className="text-emerald-300">₹13,560 / year saved</span>
            </div>
          </div>

          <ul className="grid gap-2 text-xs text-slate-300">
            <li className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Hotstar Premium
              </span>
              <span className="font-medium text-slate-100">₹299 / mo</span>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-slate-900 bg-slate-950/80 px-3 py-2">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                Netflix Standard
              </span>
              <span className="font-medium text-slate-100">₹499 / mo</span>
            </li>
            <li className="flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Suggested downgrade
              </span>
              <span className="font-medium text-emerald-300">Save ₹780 / mo</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
