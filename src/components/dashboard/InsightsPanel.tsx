import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const insights = [
  {
    type: "success",
    icon: CheckCircle,
    title: "Performance Optimized",
    description: "Data processing efficiency improved by 15% this week.",
    badge: "Positive",
    color: "border-success",
    iconBg: "bg-success/10",
    iconColor: "text-success",
  },
  {
    type: "warning",
    icon: AlertCircle,
    title: "Anomaly Detected",
    description: "Unusual pattern in dataset 'Q1_Sales' requires attention.",
    badge: "Action Required",
    color: "border-amber-500",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    type: "info",
    icon: TrendingUp,
    title: "Growth Trend",
    description: "Data volume increased 23% compared to last month.",
    badge: "Insight",
    color: "border-secondary",
    iconBg: "bg-secondary/10",
    iconColor: "text-secondary",
  },
];

export const InsightsPanel = () => {
  return (
    <div className="space-y-3">
      {insights.map((insight, index) => {
        const Icon = insight.icon;
        return (
          <div
            key={index}
            className={`glass-card p-3 rounded-lg border-l-4 ${insight.color} hover:bg-primary/5 transition-all`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${insight.iconBg} ${insight.iconColor} shrink-0`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-white leading-tight">{insight.title}</h4>
                  <Badge variant="outline" className={`text-xs px-1.5 py-0 h-5 ${insight.iconColor} border-current shrink-0`}>
                    {insight.badge}
                  </Badge>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{insight.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
