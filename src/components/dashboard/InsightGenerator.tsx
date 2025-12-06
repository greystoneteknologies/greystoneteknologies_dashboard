import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, TrendingUp, AlertTriangle, Target, Zap, Brain } from "lucide-react";
import { toast } from "sonner";

interface Insight {
  id: string;
  type: "trend" | "anomaly" | "opportunity" | "risk";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  confidence: number;
  timestamp: Date;
}

const mockInsights: Insight[] = [
  {
    id: "1",
    type: "trend",
    title: "Revenue Growth Acceleration",
    description: "Q3 revenue shows 23% increase compared to previous quarter, driven by new product adoption.",
    impact: "high",
    confidence: 92,
    timestamp: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: "2",
    type: "anomaly",
    title: "Unusual Customer Churn Pattern",
    description: "Detected 15% increase in customer churn in the enterprise segment, requires immediate attention.",
    impact: "high",
    confidence: 87,
    timestamp: new Date(Date.now() - 1000 * 60 * 15)
  },
  {
    id: "3",
    type: "opportunity",
    title: "Cross-sell Opportunity Identified",
    description: "Analytics suggest 40% of premium customers are likely to upgrade to enterprise tier.",
    impact: "medium",
    confidence: 78,
    timestamp: new Date(Date.now() - 1000 * 60 * 30)
  },
  {
    id: "4",
    type: "risk",
    title: "Supply Chain Disruption Risk",
    description: "Weather patterns indicate potential disruption in key supply routes for next quarter.",
    impact: "medium",
    confidence: 71,
    timestamp: new Date(Date.now() - 1000 * 60 * 45)
  }
];

export const InsightGenerator = () => {
  const [insights, setInsights] = useState<Insight[]>(mockInsights);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateNewInsight = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const types: Insight["type"][] = ["trend", "anomaly", "opportunity", "risk"];
      const impacts: Insight["impact"][] = ["high", "medium", "low"];
      
      const newInsight: Insight = {
        id: Date.now().toString(),
        type: types[Math.floor(Math.random() * types.length)],
        title: "New AI-Generated Insight",
        description: "Advanced machine learning algorithms have identified a new pattern in your data that requires attention.",
        impact: impacts[Math.floor(Math.random() * impacts.length)],
        confidence: Math.floor(Math.random() * 30) + 70,
        timestamp: new Date()
      };
      
      setInsights(prev => [newInsight, ...prev.slice(0, 3)]);
      setIsGenerating(false);
      toast.success("New insight generated successfully!");
    }, 2000);
  };

  const getInsightIcon = (type: Insight["type"]) => {
    switch (type) {
      case "trend": return <TrendingUp className="h-4 w-4" />;
      case "anomaly": return <AlertTriangle className="h-4 w-4" />;
      case "opportunity": return <Target className="h-4 w-4" />;
      case "risk": return <AlertTriangle className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  const getImpactColor = (impact: Insight["impact"]) => {
    switch (impact) {
      case "high": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "low": return "bg-green-500/20 text-green-400 border-green-500/30";
      default: return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const getTypeColor = (type: Insight["type"]) => {
    switch (type) {
      case "trend": return "bg-blue-500/20 text-blue-400";
      case "anomaly": return "bg-red-500/20 text-red-400";
      case "opportunity": return "bg-green-500/20 text-green-400";
      case "risk": return "bg-orange-500/20 text-orange-400";
      default: return "bg-primary/20 text-primary";
    }
  };

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Brain className="h-4 w-4 text-secondary" />
            AI Insight Generator
          </CardTitle>
          <Button
            size="sm"
            onClick={generateNewInsight}
            disabled={isGenerating}
            className="h-7 text-xs bg-gradient-to-r from-primary to-secondary text-white"
          >
            {isGenerating ? (
              <>
                <Zap className="h-3 w-3 mr-1 animate-pulse" />
                Generating...
              </>
            ) : (
              <>
                <Lightbulb className="h-3 w-3 mr-1" />
                Generate Insight
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pt-0 space-y-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="p-3 rounded-lg border bg-primary/5 border-primary/20 space-y-2 hover:bg-primary/10 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded ${getTypeColor(insight.type)}`}>
                  {getInsightIcon(insight.type)}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{insight.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{insight.description}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge className={`text-xs ${getImpactColor(insight.impact)}`}>
                  {insight.impact} impact
                </Badge>
                <span className="text-xs text-slate-500">
                  {insight.confidence}% confidence
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {insight.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
