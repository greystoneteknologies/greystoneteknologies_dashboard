import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const mockPredictionData = [
    { month: "Jan", actual: 4000, predicted: 4100, confidence_low: 3800, confidence_high: 4400 },
    { month: "Feb", actual: 3000, predicted: 3200, confidence_low: 2900, confidence_high: 3500 },
    { month: "Mar", actual: 2000, predicted: 2400, confidence_low: 2100, confidence_high: 2700 },
    { month: "Apr", actual: 2780, predicted: 2900, confidence_low: 2600, confidence_high: 3200 },
    { month: "May", actual: 1890, predicted: 2100, confidence_low: 1800, confidence_high: 2400 },
    { month: "Jun", actual: 2390, predicted: 2500, confidence_low: 2200, confidence_high: 2800 },
    { month: "Jul", actual: 3490, predicted: 3600, confidence_low: 3300, confidence_high: 3900 },
    { month: "Aug", predicted: 4000, confidence_low: 3600, confidence_high: 4400 },
    { month: "Sep", predicted: 4300, confidence_low: 3800, confidence_high: 4800 },
    { month: "Oct", predicted: 4500, confidence_low: 4000, confidence_high: 5000 },
];

export const PredictiveChart = () => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockPredictionData}>
                <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6499E9" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#6499E9" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9EDDFF" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#9EDDFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A6F6FF" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="#A6F6FF" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100, 153, 233, 0.1)" />
                <XAxis
                    dataKey="month"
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
                <Legend wrapperStyle={{ color: "#fff", fontSize: "12px" }} />

                <Area
                    type="monotone"
                    dataKey="confidence_high"
                    stroke="transparent"
                    fill="url(#colorConfidence)"
                    fillOpacity={0.2}
                    name="Confidence Interval"
                />
                <Area
                    type="monotone"
                    dataKey="confidence_low"
                    stroke="transparent"
                    fill="transparent"
                />

                <Area
                    type="monotone"
                    dataKey="predicted"
                    stroke="#9EDDFF"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="url(#colorPredicted)"
                    name="Predicted"
                />
                <Area
                    type="monotone"
                    dataKey="actual"
                    stroke="#6499E9"
                    strokeWidth={3}
                    fill="url(#colorActual)"
                    name="Actual"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
};
