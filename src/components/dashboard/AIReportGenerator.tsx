import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileText, Download, TrendingUp, BarChart3, PieChart, Brain, Clock } from "lucide-react";
import { toast } from "sonner";

interface ReportSection {
  id: string;
  title: string;
  type: "summary" | "analytics" | "predictions" | "recommendations";
  status: "pending" | "generating" | "completed";
  content?: string;
  insights?: number;
}

interface AIReport {
  id: string;
  title: string;
  type: "weekly" | "monthly" | "quarterly" | "custom";
  generatedAt: Date;
  sections: ReportSection[];
  overallProgress: number;
  isGenerating: boolean;
}

const mockReport: AIReport = {
  id: "1",
  title: "Q3 2024 Business Intelligence Report",
  type: "quarterly",
  generatedAt: new Date(),
  sections: [
    {
      id: "1",
      title: "Executive Summary",
      type: "summary",
      status: "completed",
      content: "Q3 performance exceeded expectations with 23% revenue growth and improved operational efficiency.",
      insights: 5
    },
    {
      id: "2", 
      title: "Revenue Analytics",
      type: "analytics",
      status: "completed",
      content: "Detailed analysis of revenue streams shows strong growth in enterprise segment.",
      insights: 12
    },
    {
      id: "3",
      title: "Predictive Forecast",
      type: "predictions",
      status: "generating",
      insights: 8
    },
    {
      id: "4",
      title: "Strategic Recommendations",
      type: "recommendations",
      status: "pending",
      insights: 6
    }
  ],
  overallProgress: 65,
  isGenerating: true
};

export const AIReportGenerator = () => {
  const [report, setReport] = useState<AIReport>(mockReport);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!report.isGenerating) return;

    const interval = setInterval(() => {
      setReport(prev => {
        const updatedSections = prev.sections.map(section => {
          if (section.status === "pending" && Math.random() > 0.7) {
            return { ...section, status: "generating" as const };
          }
          if (section.status === "generating" && Math.random() > 0.5) {
            return { 
              ...section, 
              status: "completed" as const,
              content: `AI-generated content for ${section.title} with detailed insights and analysis.`
            };
          }
          return section;
        });

        const completedSections = updatedSections.filter(s => s.status === "completed").length;
        const overallProgress = Math.round((completedSections / updatedSections.length) * 100);
        const isFullyComplete = completedSections === updatedSections.length;

        return {
          ...prev,
          sections: updatedSections,
          overallProgress,
          isGenerating: !isFullyComplete
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [report.isGenerating]);

  const generateNewReport = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const newReport: AIReport = {
        id: Date.now().toString(),
        title: `AI Report - ${new Date().toLocaleDateString()}`,
        type: "custom",
        generatedAt: new Date(),
        sections: [
          {
            id: "1",
            title: "Executive Summary",
            type: "summary",
            status: "generating",
            insights: 5
          },
          {
            id: "2",
            title: "Performance Analytics", 
            type: "analytics",
            status: "pending",
            insights: 10
          },
          {
            id: "3",
            title: "Future Predictions",
            type: "predictions", 
            status: "pending",
            insights: 8
          },
          {
            id: "4",
            title: "AI Recommendations",
            type: "recommendations",
            status: "pending",
            insights: 6
          }
        ],
        overallProgress: 0,
        isGenerating: true
      };
      
      setReport(newReport);
      setIsGenerating(false);
      toast.success("New AI report generation started!");
    }, 1000);
  };

  const downloadReport = () => {
    toast.success("Downloading AI report...");
  };

  const getSectionIcon = (type: ReportSection["type"]) => {
    switch (type) {
      case "summary": return <FileText className="h-4 w-4" />;
      case "analytics": return <BarChart3 className="h-4 w-4" />;
      case "predictions": return <TrendingUp className="h-4 w-4" />;
      case "recommendations": return <Brain className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: ReportSection["status"]) => {
    switch (status) {
      case "completed": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "generating": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "pending": return "bg-slate-500/20 text-slate-400 border-slate-500/30";
      default: return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500";
    if (progress >= 50) return "bg-blue-500";
    return "bg-yellow-500";
  };

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Brain className="h-4 w-4 text-secondary" />
            Exportable AI Report Generator
          </CardTitle>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={generateNewReport}
              disabled={isGenerating || report.isGenerating}
              className="h-7 text-xs bg-gradient-to-r from-primary to-secondary text-white"
            >
              {isGenerating ? (
                <>
                  <Clock className="h-3 w-3 mr-1 animate-pulse" />
                  Starting...
                </>
              ) : (
                <>
                  <FileText className="h-3 w-3 mr-1" />
                  New Report
                </>
              )}
            </Button>
            <Button
              size="sm"
              onClick={downloadReport}
              disabled={report.overallProgress < 100}
              className="h-7 text-xs bg-primary/20 text-primary border-primary/30 hover:bg-primary/30"
            >
              <Download className="h-3 w-3 mr-1" />
              Export
            </Button>
          </div>
        </div>
        
        {/* Overall Progress */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400">Report Generation</span>
            <span className="text-xs font-medium text-white">{report.overallProgress}%</span>
          </div>
          <Progress value={report.overallProgress} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <PieChart className={`h-3 w-3 ${report.isGenerating ? "text-blue-400 animate-pulse" : "text-slate-500"}`} />
          <span className="text-xs text-slate-400">
            {report.isGenerating ? "AI is generating insights..." : "Report ready for export"}
          </span>
        </div>

        {report.sections.map((section) => (
          <div
            key={section.id}
            className={`p-3 rounded-lg border ${getStatusColor(section.status)} space-y-2`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded ${
                  section.status === "completed" ? "bg-green-500/20 text-green-400" :
                  section.status === "generating" ? "bg-blue-500/20 text-blue-400" :
                  "bg-slate-500/20 text-slate-400"
                }`}>
                  {getSectionIcon(section.type)}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{section.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    {section.content || "AI is analyzing data..."}
                  </p>
                </div>
              </div>
              <Badge className={`text-xs ${getStatusColor(section.status)}`}>
                {section.status}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                {section.insights} AI insights generated
              </span>
              {section.status === "generating" && (
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
              )}
            </div>
          </div>
        ))}
        
        <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30">
          <h4 className="text-sm font-medium text-white mb-2">Report Summary</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400">Type:</span>
              <span className="text-white ml-1 capitalize">{report.type}</span>
            </div>
            <div>
              <span className="text-slate-400">Sections:</span>
              <span className="text-white ml-1">{report.sections.length}</span>
            </div>
            <div>
              <span className="text-slate-400">Total Insights:</span>
              <span className="text-white ml-1">
                {report.sections.reduce((sum, s) => sum + (s.insights || 0), 0)}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Generated:</span>
              <span className="text-white ml-1">{report.generatedAt.toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
