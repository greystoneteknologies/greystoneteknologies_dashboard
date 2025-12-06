import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, Activity, Shield, AlertCircle, Play, Pause } from "lucide-react";
import { toast } from "sonner";

interface AnomalyEvent {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  source: string;
  timestamp: Date;
  severity: number;
}

const mockAnomalies: AnomalyEvent[] = [
  {
    id: "1",
    type: "critical",
    title: "Server Response Time Spike",
    description: "API response time exceeded 5 second threshold",
    source: "Production Server",
    timestamp: new Date(Date.now() - 1000 * 30),
    severity: 95
  },
  {
    id: "2",
    type: "warning",
    title: "Unusual Traffic Pattern",
    description: "Detected 300% increase in requests from unknown IP ranges",
    source: "Load Balancer",
    timestamp: new Date(Date.now() - 1000 * 60 * 2),
    severity: 75
  },
  {
    id: "3",
    type: "info",
    title: "Database Connection Pool Exhaustion",
    description: "Connection pool utilization at 85%",
    source: "Database Cluster",
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    severity: 60
  }
];

export const RealTimeAnomalyDetection = () => {
  const [anomalies, setAnomalies] = useState<AnomalyEvent[]>(mockAnomalies);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [systemHealth, setSystemHealth] = useState(92);

  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      // Simulate real-time anomaly detection
      if (Math.random() > 0.8) {
        const types: AnomalyEvent["type"][] = ["critical", "warning", "info"];
        const sources = ["API Gateway", "Database", "Cache Server", "Message Queue", "Load Balancer"];
        
        const newAnomaly: AnomalyEvent = {
          id: Date.now().toString(),
          type: types[Math.floor(Math.random() * types.length)],
          title: "Real-time Anomaly Detected",
          description: "Automated monitoring system has identified unusual behavior",
          source: sources[Math.floor(Math.random() * sources.length)],
          timestamp: new Date(),
          severity: Math.floor(Math.random() * 40) + 60
        };
        
        setAnomalies(prev => [newAnomaly, ...prev.slice(0, 4)]);
        
        if (newAnomaly.type === "critical") {
          toast.error(`Critical anomaly: ${newAnomaly.title}`);
        }
      }

      // Update system health
      setSystemHealth(prev => {
        const change = (Math.random() - 0.5) * 10;
        const newHealth = Math.max(0, Math.min(100, prev + change));
        return Math.round(newHealth);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const getAnomalyColor = (type: AnomalyEvent["type"]) => {
    switch (type) {
      case "critical": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "warning": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "info": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default: return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 80) return "bg-green-500";
    if (health >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getSeverityColor = (severity: number) => {
    if (severity >= 80) return "text-red-400";
    if (severity >= 60) return "text-yellow-400";
    return "text-blue-400";
  };

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Shield className="h-4 w-4 text-secondary" />
            Real-Time Anomaly Detection
          </CardTitle>
          <Button
            size="sm"
            variant={isMonitoring ? "destructive" : "default"}
            onClick={() => setIsMonitoring(!isMonitoring)}
            className="h-7 text-xs"
          >
            {isMonitoring ? (
              <>
                <Pause className="h-3 w-3 mr-1" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3 mr-1" />
                Monitor
              </>
            )}
          </Button>
        </div>
        
        {/* System Health Indicator */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-400">System Health</span>
            <span className={`text-xs font-medium ${getSeverityColor(systemHealth)}`}>
              {systemHealth}%
            </span>
          </div>
          <Progress value={systemHealth} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Activity className={`h-3 w-3 ${isMonitoring ? "text-green-400 animate-pulse" : "text-slate-500"}`} />
          <span className="text-xs text-slate-400">
            {isMonitoring ? "Monitoring Active" : "Monitoring Paused"}
          </span>
        </div>

        {anomalies.map((anomaly) => (
          <div
            key={anomaly.id}
            className={`p-3 rounded-lg border ${getAnomalyColor(anomaly.type)} space-y-2 hover:opacity-80 transition-opacity`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <div>
                  <h4 className="text-sm font-medium text-white">{anomaly.title}</h4>
                  <p className="text-xs text-slate-400 mt-1">{anomaly.description}</p>
                </div>
              </div>
              <Badge className={`text-xs ${getAnomalyColor(anomaly.type)}`}>
                {anomaly.type}
              </Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Source: {anomaly.source}</span>
                <span className={`text-xs font-medium ${getSeverityColor(anomaly.severity)}`}>
                  Severity: {anomaly.severity}%
                </span>
              </div>
              <span className="text-xs text-slate-500">
                {anomaly.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
