import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { mockTrendData } from "@/lib/mockData";

export const TrendChart = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={mockTrendData}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#071952" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#071952" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0B666A" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#0B666A" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(7, 25, 82, 0.1)" />
        <XAxis
          dataKey="time"
          stroke="rgba(148, 163, 184, 0.5)"
          tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 12 }}
          axisLine={{ stroke: "rgba(7, 25, 82, 0.2)" }}
        />
        <YAxis
          stroke="rgba(148, 163, 184, 0.5)"
          tick={{ fill: "rgba(148, 163, 184, 0.8)", fontSize: 12 }}
          axisLine={{ stroke: "rgba(7, 25, 82, 0.2)" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "rgba(15, 23, 42, 0.95)",
            border: "1px solid rgba(7, 25, 82, 0.3)",
            borderRadius: "12px",
            color: "#fff",
            backdropFilter: "blur(12px)",
            padding: "12px"
          }}
          labelStyle={{ color: "#0B666A", fontWeight: 600, marginBottom: "8px" }}
          itemStyle={{ color: "#fff" }}
        />
        <Area
          type="monotone"
          dataKey="predicted"
          stroke="#0B666A"
          strokeWidth={2}
          strokeDasharray="5 5"
          fill="url(#colorPredicted)"
        />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#071952"
          strokeWidth={3}
          fill="url(#colorValue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};
