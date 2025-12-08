import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Lightbulb, Target, TrendingUp, RefreshCw, Download, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const AIInsights = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [insights, setInsights] = useState([
        {
            id: 1,
            title: "Performance Optimization Detected",
            description: "System efficiency increased by 23% after recent algorithm updates",
            type: "optimization",
            confidence: 94,
            timestamp: "2 minutes ago"
        },
        {
            id: 2,
            title: "Anomalous Pattern Identified",
            description: "Unusual spike in data processing volume detected in sector 7",
            type: "anomaly",
            confidence: 87,
            timestamp: "15 minutes ago"
        },
        {
            id: 3,
            title: "Predictive Alert",
            description: "Current trends suggest 40% increase in load over next 24 hours",
            type: "prediction",
            confidence: 91,
            timestamp: "1 hour ago"
        }
    ]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const generateNewInsight = () => {
        toast.info("AI is analyzing data patterns...");
        setTimeout(() => {
            const newInsight = {
                id: insights.length + 1,
                title: "New Pattern Discovered",
                description: "AI has identified a new correlation between data flow and system performance",
                type: "discovery",
                confidence: 89,
                timestamp: "Just now"
            };
            setInsights([newInsight, ...insights]);
            toast.success("New insight generated successfully");
        }, 2000);
    };

    const handleExportInsights = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            insights: insights,
            aiStatus: {
                status: "Active",
                accuracy: "98.7%",
                monitoring: "24/7"
            },
            type: 'ai-insights'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ai-insights-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("AI insights exported successfully");
    };

    const getInsightIcon = (type: string) => {
        switch (type) {
            case 'optimization': return <TrendingUp className="h-4 w-4 text-green-400" />;
            case 'anomaly': return <Target className="h-4 w-4 text-red-400" />;
            case 'prediction': return <Brain className="h-4 w-4 text-blue-400" />;
            default: return <Lightbulb className="h-4 w-4 text-yellow-400" />;
        }
    };

    const getConfidenceColor = (confidence: number) => {
        if (confidence >= 90) return 'text-green-400';
        if (confidence >= 80) return 'text-yellow-400';
        return 'text-red-400';
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Brain className="h-8 w-8 text-secondary" />
                            AI Insights
                        </h1>
                        <p className="text-slate-400 mt-1">AI-driven insight extraction and analysis</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExportInsights}>
                            <Download className="h-4 w-4 mr-2" />Export Insights
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={generateNewInsight}>
                            <Sparkles className="h-4 w-4 mr-2" />Generate Insight
                        </Button>
                    </div>
                </div>

                {/* AI Status */}
                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white flex items-center gap-2">
                            <Brain className="h-5 w-5 text-secondary" />
                            AI Engine Status
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-green-400">Active</div>
                                <p className="text-xs text-slate-400 mt-1">System Status</p>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">98.7%</div>
                                <p className="text-xs text-slate-400 mt-1">Model Accuracy</p>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">24/7</div>
                                <p className="text-xs text-slate-400 mt-1">Monitoring</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Insights List */}
                <div className="space-y-4">
                    <h2 className="text-xl font-semibold text-white">Recent Insights</h2>
                    {insights.map((insight) => (
                        <Card key={insight.id} className="glass-card border-primary/20">
                            <CardContent className="p-4">
                                <div className="flex items-start gap-3">
                                    <div className="mt-1">
                                        {getInsightIcon(insight.type)}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-semibold">{insight.title}</h3>
                                        <p className="text-slate-400 text-sm mt-1">{insight.description}</p>
                                        <div className="flex items-center gap-4 mt-3">
                                            <span className={`text-xs font-semibold ${getConfidenceColor(insight.confidence)}`}>
                                                {insight.confidence}% Confidence
                                            </span>
                                            <span className="text-xs text-slate-500">{insight.timestamp}</span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* AI Processing Visualization */}
                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">AI Processing Pipeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px] flex items-center justify-center text-slate-400">
                            <div className="text-center">
                                <Brain className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />
                                <p>AI neural network visualization</p>
                                <p className="text-sm mt-2">Real-time processing pipeline would appear here</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default AIInsights;