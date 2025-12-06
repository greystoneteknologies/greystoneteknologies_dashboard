import { Badge } from "@/components/ui/badge";
import { mockDatasets } from "@/lib/mockData";
import { FileText, Calendar, Database } from "lucide-react";

export const DatasetsTable = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="space-y-3 animate-fade-in">
      {mockDatasets.map((dataset, index) => (
        <div
          key={dataset.id}
          className="p-4 rounded-lg bg-[#6499E9]/5 border border-[#6499E9]/20 hover:bg-[#6499E9]/10 hover:border-[#6499E9]/40 transition-all duration-300 animate-fade-in-up group"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-[#6499E9]/20 text-[#9EDDFF] group-hover:bg-[#6499E9]/30 transition-colors">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-medium text-white group-hover:text-[#9EDDFF] transition-colors">{dataset.name}</h4>
                <div className="flex items-center gap-4 mt-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(dataset.uploadedAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Database className="w-3 h-3" />
                    {dataset.recordCount.toLocaleString()} records
                  </span>
                  <span className="bg-slate-800/50 px-1.5 py-0.5 rounded text-slate-300">{dataset.size}</span>
                </div>
              </div>
            </div>
            <Badge
              variant={dataset.status === "processed" ? "default" : "secondary"}
              className={dataset.status === "processed"
                ? "bg-[#BEFFF7]/10 text-[#BEFFF7] hover:bg-[#BEFFF7]/20 border-[#BEFFF7]/20"
                : "bg-slate-700/50 text-slate-300 hover:bg-slate-700/70 border-slate-600/50"}
            >
              {dataset.status}
            </Badge>
          </div>
          <div className="grid grid-cols-4 gap-4 pt-3 border-t border-[#6499E9]/20">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Average</p>
              <p className="text-sm font-bold text-white">{dataset.stats.avg}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Min</p>
              <p className="text-sm font-bold text-white">{dataset.stats.min}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Max</p>
              <p className="text-sm font-bold text-white">{dataset.stats.max}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Std Dev</p>
              <p className="text-sm font-bold text-[#9EDDFF]">{dataset.stats.stdDev}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
