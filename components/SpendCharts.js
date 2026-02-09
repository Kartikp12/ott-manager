import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const formatCurrency = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function SpendCharts({ analysis }) {
  if (!analysis) return null;

  const barData = [
    {
      name: "Current spend",
      amount: analysis.currentMonthlySpend,
    },
    {
      name: "Optimized spend",
      amount: analysis.optimizedMonthlySpend,
    },
  ];

  const pieData = [
    { name: "Savings", value: analysis.savings },
    { name: "Final spend", value: analysis.optimizedMonthlySpend },
  ];

  const COLORS = ["#22c55e", "#f97316"];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* ===== BAR CHART CARD ===== */}
      <div className="card space-y-3">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">
            Monthly spend comparison
          </h2>
          <p className="text-xs text-slate-400">
            Your current vs optimized monthly spend, visualized.
          </p>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer>
            <BarChart data={barData} barCategoryGap={40}>
              <XAxis
                dataKey="name"
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                axisLine={{ stroke: "#1f2937" }}
                tickLine={{ stroke: "#1f2937" }}
              />
              <YAxis
                tickFormatter={formatCurrency}
                tick={{ fill: "#9ca3af", fontSize: 11 }}
                axisLine={{ stroke: "#1f2937" }}
                tickLine={{ stroke: "#1f2937" }}
              />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "#020617",
                  borderColor: "#1f2937",
                  borderRadius: 12,
                  fontSize: 12,
                  color: "#e5e7eb",
                }}
                cursor={{ fill: "rgba(15,23,42,0.4)" }}
              />
              <Bar
                dataKey="amount"
                radius={[8, 8, 0, 0]}
                fill="url(#spendGradient)"
              />
              <defs>
                <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity={0.2} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== PIE CHART CARD ===== */}
      <div className="card space-y-3">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">
            Savings breakdown
          </h2>
          <p className="text-xs text-slate-400">
            How much you keep vs what you still spend after optimization.
          </p>
        </div>

        <div className="h-60 w-full">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={95}
                labelLine={false}
                label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: "#020617",
                  borderColor: "#1f2937",
                  borderRadius: 12,
                  fontSize: 12,
                  color: "#e5e7eb",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
