import { Upload, Lightbulb, Eye, AlertTriangle, FileText } from "lucide-react";

const activities = [
  { icon: Upload, label: "Uploaded dataset: Operations_Log_Q1_2025.csv", time: "2 hours ago", user: "Alex Chen", color: "text-[#6499E9]", bg: "bg-[#6499E9]/10" },
  { icon: Lightbulb, label: "Generated insight: Performance Spike Detected", time: "3 hours ago", user: "System", color: "text-[#9EDDFF]", bg: "bg-[#9EDDFF]/10" },
  { icon: Eye, label: "Viewed analytics dashboard", time: "3 hours ago", user: "Alex Chen", color: "text-[#A6F6FF]", bg: "bg-[#A6F6FF]/10" },
  { icon: AlertTriangle, label: "Acknowledged alert: Network Anomaly Pattern", time: "3 hours ago", user: "Alex Chen", color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: FileText, label: "Exported report: Monthly Analytics Summary", time: "3 hours ago", user: "Alex Chen", color: "text-[#BEFFF7]", bg: "bg-[#BEFFF7]/10" },
];

export const ActivityFeed = () => {
  return (
    <div className="space-y-3">
      {activities.map((activity, index) => {
        const Icon = activity.icon;
        return (
          <div key={index} className="flex items-start gap-3">
            <div className={`p-2 rounded-lg ${activity.bg} ${activity.color} shrink-0`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white font-medium leading-tight">{activity.label}</p>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-xs text-slate-400">{activity.time}</p>
                <span className="text-slate-600">•</span>
                <p className="text-xs text-slate-500">{activity.user}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
