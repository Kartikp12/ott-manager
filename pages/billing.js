import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";
import {
  collection,
  getDocs,
  addDoc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { analyzeSubscriptions } from "../lib/costAnalyzer";

export default function Billing() {
  const { user } = useAuth();
  const router = useRouter();

  const [analysis, setAnalysis] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payDisabled, setPayDisabled] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }

    const loadData = async () => {
      // Load subscriptions
      const subsSnap = await getDocs(
        collection(db, "users", user.uid, "subscriptions")
      );
      const subs = subsSnap.docs.map((d) => d.data());
      const result = analyzeSubscriptions(subs);
      setAnalysis(result);

      // Load payment history
      const paymentsRef = query(
        collection(db, "users", user.uid, "payments"),
        orderBy("createdAt", "desc")
      );
      const paymentSnap = await getDocs(paymentsRef);

      const history = paymentSnap.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setPayments(history);

      // Disable pay button if last payment succeeded
      if (history.length > 0 && history[0].status === "success") {
        setPayDisabled(true);
      }

      setLoading(false);
    };

    loadData();
  }, [user, router]);

  const payNow = async () => {
    if (payDisabled) return;

    const yearlyAmount = analysis.optimizedMonthlySpend * 12;

    const res = await fetch("/api/razorpay/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: yearlyAmount }),
    });

    const order = await res.json();

    if (!window.Razorpay) {
      alert("Razorpay SDK not loaded. Refresh page.");
      return;
    }

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: "INR",
      name: "OTT Subscription Manager",
      description: "Optimized yearly payment",
      order_id: order.id,
      handler: async function (response) {
        await addDoc(
          collection(db, "users", user.uid, "payments"),
          {
            amount: yearlyAmount,
            razorpayOrderId: order.id,
            razorpayPaymentId: response.razorpay_payment_id,
            status: "success",
            createdAt: new Date(),
          }
        );

        alert("Payment successful!");
        router.reload();
      },
      prefill: {
        email: user.email,
      },
      theme: {
        color: "#22c55e",
      },
    };

    const razor = new window.Razorpay(options);
    razor.open();
  };

  if (!user || loading) return <p>Loading...</p>;

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      {/* ===== HEADER WITH HOME BUTTON ===== */}
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-lg font-semibold tracking-tight">Billing</h1>
          <p className="text-xs text-slate-400">
            Review your optimized payment summary and transaction history.
          </p>
        </div>
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="btn-secondary text-xs"
        >
          Back to dashboard
        </button>
      </div>

      {/* ===== BILL SUMMARY ===== */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold tracking-tight">
              Billing summary
            </h2>
            <p className="text-xs text-slate-400">
              We charge a single optimized yearly amount via Razorpay.
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs">
            <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-300">
              Optimized yearly
            </p>
            <p className="text-sm font-semibold text-emerald-300">
              ₹{analysis.optimizedMonthlySpend * 12}
            </p>
          </div>
        </div>

        <div className="grid gap-3 text-xs sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Current monthly
            </p>
            <p className="text-sm font-semibold text-slate-50">
              ₹{analysis.currentMonthlySpend}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
            <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
              Optimized monthly
            </p>
            <p className="text-sm font-semibold text-emerald-300">
              ₹{analysis.optimizedMonthlySpend}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2">
            <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-300/80">
              Estimated yearly savings
            </p>
            <p className="text-sm font-semibold text-emerald-300">
              ₹
              {(analysis.currentMonthlySpend - analysis.optimizedMonthlySpend) *
                12}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={payNow}
          disabled={payDisabled}
          className="btn-primary mt-2 w-full text-sm disabled:bg-slate-700 disabled:text-slate-300"
        >
          {payDisabled ? "Already Paid" : "Pay with Razorpay"}
        </button>
      </div>

      {/* ===== PAYMENT HISTORY ===== */}
      <div className="card space-y-3">
        <h2 className="text-sm font-semibold tracking-tight">
          Payment history
        </h2>

        {payments.length === 0 ? (
          <p className="text-xs text-slate-400">
            You haven&apos;t completed any payments yet. Once you pay via
            Razorpay, your receipts will appear here.
          </p>
        ) : (
          <ul className="space-y-2 text-xs">
            {payments.map((p) => (
              <li
                key={p.id}
                className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-semibold text-emerald-300">
                      ₹{p.amount}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {p.createdAt?.toDate
                        ? p.createdAt.toDate().toLocaleString()
                        : new Date(p.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="space-y-1 text-right">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                      {p.status === "success" ? "Paid" : p.status}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Payment ID:{" "}
                      <span className="font-mono text-[11px] text-slate-300">
                        {p.razorpayPaymentId}
                      </span>
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
