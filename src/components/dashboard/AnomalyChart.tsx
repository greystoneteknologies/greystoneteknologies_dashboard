import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { mockAnomalyData } from "@/lib/mockData";

export const AnomalyChart = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={mockAnomalyData}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 153, 233, 0.1)" />
        <XAxis
          dataKey="category"
          stroke="rgba(148, 163, 184, 0.5)"
          tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 12 }}
          axisLine={{ stroke: "rgba(100, 153, 233, 0.2)" }}
        />
        <YAxis
          stroke="rgba(148, 163, 184, 0.5)"
          tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 12 }}
          axisLine={{ stroke: "rgba(100, 153, 233, 0.2)" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "1px solid rgba(100, 153, 233, 0.3)",
            borderRadius: "12px",
            color: "#fff",
            backdropFilter: "blur(12px)",
            padding: "12px"
          }}
          labelStyle={{ color: "#9EDDFF", fontWeight: 600, marginBottom: "8px" }}
          itemStyle={{ color: "#fff" }}
        />
        <Legend
          wrapperStyle={{ color: "#fff", fontSize: "12px" }}
        />
        <Bar dataKey="normal" fill="#6499E9" radius={[8, 8, 0, 0]} />
        <Bar dataKey="anomaly" fill="#ef4444" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};
