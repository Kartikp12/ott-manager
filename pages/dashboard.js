import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { analyzeSubscriptions } from "../lib/costAnalyzer";
import { getUpcomingReminders } from "../lib/reminderEngine";
import SpendCharts from "../components/SpendCharts";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [subscriptions, setSubscriptions] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newSub, setNewSub] = useState({
    name: "",
    plan: "",
    monthlyCost: "",
    billingCycle: "monthly",
    renewalDate: "",
    usage: "Medium",
    reminderEnabled: true,
  });

  const [editingSubId, setEditingSubId] = useState(null);
  const [editSub, setEditSub] = useState({});

  useEffect(() => {
    if (!user) {
      router.push("/login");
      return;
    }

    const loadSubscriptions = async () => {
      const subsRef = collection(db, "users", user.uid, "subscriptions");
      const snapshot = await getDocs(subsRef);

      let subs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setSubscriptions(subs);
      setAnalysis(analyzeSubscriptions(subs));
      setReminders(getUpcomingReminders(subs));
      setLoading(false);
    };

    loadSubscriptions();
  }, [user, router]);

  // ===== ADD SUBSCRIPTION =====
  const addSubscription = async () => {
    if (!newSub.name || !newSub.monthlyCost || !newSub.renewalDate) {
      alert("Please fill all required fields");
      return;
    }

    const subsRef = collection(db, "users", user.uid, "subscriptions");

    const payload = {
      ...newSub,
      monthlyCost: Number(newSub.monthlyCost),
    };

    const docRef = await addDoc(subsRef, payload);

    const updatedSubs = [...subscriptions, { id: docRef.id, ...payload }];
    setSubscriptions(updatedSubs);
    setAnalysis(analyzeSubscriptions(updatedSubs));
    setReminders(getUpcomingReminders(updatedSubs));

    setNewSub({
      name: "",
      plan: "",
      monthlyCost: "",
      billingCycle: "monthly",
      renewalDate: "",
      usage: "Medium",
      reminderEnabled: true,
    });
  };

  // ===== EDIT SUBSCRIPTION =====
  const startEdit = (sub) => {
    setEditingSubId(sub.id);
    setEditSub({ ...sub });
  };

  const cancelEdit = () => {
    setEditingSubId(null);
    setEditSub({});
  };

  const saveEdit = async () => {
    const subRef = doc(db, "users", user.uid, "subscriptions", editingSubId);

    const payload = {
      ...editSub,
      monthlyCost: Number(editSub.monthlyCost),
    };

    await updateDoc(subRef, payload);

    const updatedSubs = subscriptions.map((sub) =>
      sub.id === editingSubId ? { id: sub.id, ...payload } : sub
    );

    setSubscriptions(updatedSubs);
    setAnalysis(analyzeSubscriptions(updatedSubs));
    setReminders(getUpcomingReminders(updatedSubs));

    cancelEdit();
  };

  // ===== DELETE SUBSCRIPTION =====
  const deleteSubscription = async (subId) => {
    if (!confirm("Delete this subscription?")) return;

    const subRef = doc(db, "users", user.uid, "subscriptions", subId);
    await deleteDoc(subRef);

    const updatedSubs = subscriptions.filter((sub) => sub.id !== subId);

    setSubscriptions(updatedSubs);
    setAnalysis(analyzeSubscriptions(updatedSubs));
    setReminders(getUpcomingReminders(updatedSubs));
  };

  if (!user || loading) return <p>Loading...</p>;

  return (
    <div className="space-y-8">
      {/* ===== PROFILE ===== */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/90 px-5 py-4 shadow-xl shadow-black/40 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Logged in as
          </p>
          <p className="text-sm font-medium text-slate-50">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="btn-secondary border-red-500/50 bg-red-500/10 text-xs font-semibold text-red-200 hover:border-red-400 hover:bg-red-500/20"
        >
          Log out
        </button>
      </section>

      <section className="space-y-3">
        <h1 className="text-xl font-semibold tracking-tight">Dashboard</h1>
        <p className="max-w-2xl text-xs text-slate-400 sm:text-sm">
          Track every OTT subscription in one place, understand what you pay
          for, and see your monthly savings as you optimize.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
        {/* ===== ADD SUBSCRIPTION ===== */}
        <div className="card space-y-5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold tracking-tight">
              Add subscription
            </h2>
            <p className="text-xs text-slate-400">
              Add each OTT service you pay for. We&apos;ll handle the math.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1.5">
              <label className="label" htmlFor="service-name">
                Service name
              </label>
              <input
                id="service-name"
                className="input"
                placeholder="Netflix, Hotstar, Prime Video..."
                value={newSub.name}
                onChange={(e) =>
                  setNewSub({ ...newSub, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-1.5">
              <label className="label" htmlFor="plan">
                Plan
              </label>
              <input
                id="plan"
                className="input"
                placeholder="Standard, Mobile-only, Family..."
                value={newSub.plan}
                onChange={(e) =>
                  setNewSub({ ...newSub, plan: e.target.value })
                }
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="label" htmlFor="monthly-cost">
                  Monthly cost (₹)
                </label>
                <input
                  id="monthly-cost"
                  type="number"
                  className="input"
                  placeholder="499"
                  value={newSub.monthlyCost}
                  onChange={(e) =>
                    setNewSub({ ...newSub, monthlyCost: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1.5">
                <label className="label" htmlFor="renewal-date">
                  Next renewal date
                </label>
                <input
                  id="renewal-date"
                  type="date"
                  className="input"
                  value={newSub.renewalDate}
                  onChange={(e) =>
                    setNewSub({ ...newSub, renewalDate: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="label" htmlFor="usage">
                  Usage level
                </label>
                <select
                  id="usage"
                  className="input bg-slate-950"
                  value={newSub.usage}
                  onChange={(e) =>
                    setNewSub({ ...newSub, usage: e.target.value })
                  }
                >
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={addSubscription}
            className="btn-primary mt-1 w-full text-sm"
          >
            Add subscription
          </button>
        </div>

        {/* ===== SUBSCRIPTIONS & REMINDERS ===== */}
        <div className="space-y-5">
          <div className="card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold tracking-tight">
                Your subscriptions
              </h2>
              <p className="text-[11px] text-slate-400">
                {subscriptions.length === 0
                  ? "No subscriptions added yet"
                  : `${subscriptions.length} linked`}
              </p>
            </div>

            <ul className="space-y-2 text-xs">
              {subscriptions.length === 0 ? (
                <li className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 px-3 py-4 text-center text-slate-400">
                  Add your first subscription on the left to see insights here.
                </li>
              ) : (
                subscriptions.map((sub) => (
                  <li
                    key={sub.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-3 shadow-sm shadow-black/40"
                  >
                    {editingSubId === sub.id ? (
                      <div className="space-y-2">
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            className="input text-xs"
                            value={editSub.name}
                            onChange={(e) =>
                              setEditSub({
                                ...editSub,
                                name: e.target.value,
                              })
                            }
                          />
                          <input
                            className="input text-xs"
                            value={editSub.plan}
                            onChange={(e) =>
                              setEditSub({
                                ...editSub,
                                plan: e.target.value,
                              })
                            }
                          />
                        </div>

                        <div className="grid gap-2 sm:grid-cols-3">
                          <input
                            type="number"
                            className="input text-xs"
                            value={editSub.monthlyCost}
                            onChange={(e) =>
                              setEditSub({
                                ...editSub,
                                monthlyCost: e.target.value,
                              })
                            }
                          />
                          <input
                            type="date"
                            className="input text-xs"
                            value={editSub.renewalDate}
                            onChange={(e) =>
                              setEditSub({
                                ...editSub,
                                renewalDate: e.target.value,
                              })
                            }
                          />
                          <select
                            className="input bg-slate-950 text-xs"
                            value={editSub.usage}
                            onChange={(e) =>
                              setEditSub({
                                ...editSub,
                                usage: e.target.value,
                              })
                            }
                          >
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                          </select>
                        </div>

                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className="btn-secondary px-3 py-1 text-[11px]"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={saveEdit}
                            className="btn-primary px-3 py-1 text-[11px]"
                          >
                            Save changes
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-1">
                          <p className="text-xs font-semibold text-slate-50">
                            {sub.name}{" "}
                            <span className="text-[11px] text-slate-400">
                              • {sub.plan}
                            </span>
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Usage:{" "}
                            <span className="font-medium text-emerald-300">
                              {sub.usage}
                            </span>
                            {sub.renewalDate && (
                              <>
                                {" "}
                                • Renews on{" "}
                                {new Date(
                                  sub.renewalDate
                                ).toLocaleDateString()}
                              </>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-semibold text-slate-50">
                            ₹{sub.monthlyCost}/mo
                          </p>
                          <button
                            type="button"
                            onClick={() => startEdit(sub)}
                            className="btn-secondary px-3 py-1 text-[11px]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteSubscription(sub.id)}
                            className="rounded-lg border border-red-500/60 bg-red-500/10 px-3 py-1 text-[11px] font-semibold text-red-200 transition hover:border-red-400 hover:bg-red-500/20"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </li>
                ))
              )}
            </ul>
          </div>

          {/* ===== REMINDERS ===== */}
          <div className="card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold tracking-tight">
                Upcoming renewals
              </h2>
              <p className="text-[11px] text-slate-400">
                {reminders.length === 0
                  ? "All clear for now"
                  : `${reminders.length} upcoming`}
              </p>
            </div>
            {reminders.length === 0 ? (
              <p className="text-xs text-slate-400">
                No upcoming renewals in the next cycle. We&apos;ll surface them
                here in advance.
              </p>
            ) : (
              <ul className="space-y-1.5 text-xs text-slate-200">
                {reminders.map((r, i) => (
                  <li
                    key={i}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2"
                  >
                    {r}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {/* ===== ANALYSIS & CHARTS ===== */}
      {analysis && (
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-sm font-semibold tracking-tight">
                Cost analysis
              </h2>
              <p className="text-xs text-slate-400">
                See your current spend vs. optimized spend, with yearly impact.
              </p>
            </div>
            <div className="flex gap-3 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  Current monthly
                </p>
                <p className="text-sm font-semibold text-slate-50">
                  ₹{analysis.currentMonthlySpend}
                </p>
              </div>
              <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-3 py-2">
                <p className="text-[11px] uppercase tracking-[0.16em] text-emerald-300/80">
                  Optimized monthly
                </p>
                <p className="text-sm font-semibold text-emerald-300">
                  ₹{analysis.optimizedMonthlySpend}
                </p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2">
                <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                  Savings
                </p>
                <p className="text-sm font-semibold text-emerald-300">
                  ₹{analysis.savings} ({analysis.savingsPercent}%)
                </p>
              </div>
            </div>
          </div>

          <SpendCharts analysis={analysis} />

          {/* ===== BILLING CTA ===== */}
          <div className="card flex flex-col justify-between gap-3 border-emerald-500/40 bg-emerald-500/5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-emerald-200">
                Lock in your optimized yearly spend
              </h3>
              <p className="text-xs text-emerald-100/90">
                Pay once for the optimized amount instead of the scattered
                monthly charges.
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 text-xs">
              <p className="text-slate-200">
                Pay{" "}
                <span className="font-semibold text-emerald-300">
                  ₹{analysis.optimizedMonthlySpend * 12}
                </span>{" "}
                yearly instead of{" "}
                <span className="font-semibold">
                  ₹{analysis.currentMonthlySpend * 12}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => router.push("/billing")}
                className="btn-primary px-4 py-2 text-xs"
              >
                Go to billing
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
