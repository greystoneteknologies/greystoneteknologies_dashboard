import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, Brain, TrendingUp, RefreshCw, Download, Filter } from 'lucide-react';
import { toast } from 'sonner';

const RealTimeAnalytics = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [metrics, setMetrics] = useState({
        activeUsers: 0,
        dataPoints: 0,
        processingSpeed: 0,
        accuracy: 0,
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setMetrics({
                activeUsers: 1247,
                dataPoints: 52847,
                processingSpeed: 1.2,
                accuracy: 98.5,
            });
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleRefresh = () => {
        setIsLoading(true);
        toast.info("Refreshing real-time data...");
        setTimeout(() => {
            setMetrics(prev => ({
                ...prev,
                activeUsers: prev.activeUsers + Math.floor(Math.random() * 100 - 50),
                dataPoints: prev.dataPoints + Math.floor(Math.random() * 1000),
            }));
            setIsLoading(false);
            toast.success("Data refreshed successfully");
        }, 1500);
    };

    const handleExport = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            metrics: metrics,
            type: 'realtime-analytics'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `realtime-analytics-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("Analytics data exported successfully");
    };

    const handleFilter = () => {
        toast.info("Filter options would open here with date range and metric selection");
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Real-time Analytics</h1>
                        <p className="text-slate-400 mt-1">Live data streaming and real-time insights</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleFilter}>
                            <Filter className="h-4 w-4 mr-2" />Filter
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExport}>
                            <Download className="h-4 w-4 mr-2" />Export
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={handleRefresh}>
                            <RefreshCw className="h-4 w-4 mr-2" />Refresh
                        </Button>
                    </div>
                </div>

                {/* KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                    <Card className="glass-card border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-white text-sm flex items-center gap-2">
                                <Activity className="h-4 w-4 text-secondary" />
                                Active Users
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{isLoading ? "..." : metrics.activeUsers.toLocaleString()}</div>
                            <p className="text-xs text-slate-400 mt-1">Live now</p>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-white text-sm flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-secondary" />
                                Data Points
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{isLoading ? "..." : metrics.dataPoints.toLocaleString()}</div>
                            <p className="text-xs text-slate-400 mt-1">Processed today</p>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-white text-sm flex items-center gap-2">
                                <Brain className="h-4 w-4 text-secondary" />
                                Processing Speed
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{isLoading ? "..." : `${metrics.processingSpeed}s`}</div>
                            <p className="text-xs text-slate-400 mt-1">Average latency</p>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-primary/20">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-white text-sm flex items-center gap-2">
                                <Activity className="h-4 w-4 text-secondary" />
                                Accuracy
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-white">{isLoading ? "..." : `${metrics.accuracy}%`}</div>
                            <p className="text-xs text-slate-400 mt-1">Model accuracy</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Main Content */}
                <div className="grid gap-2 sm:gap-3 lg:grid-cols-2">
                    <Card className="glass-card border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-white">Live Data Stream</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] flex items-center justify-center text-slate-400">
                                <div className="text-center">
                                    <Activity className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />
                                    <p>Real-time data visualization</p>
                                    <p className="text-sm mt-2">Live streaming chart would appear here</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-primary/20">
                        <CardHeader>
                            <CardTitle className="text-white">Performance Metrics</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[300px] flex items-center justify-center text-slate-400">
                                <div className="text-center">
                                    <TrendingUp className="h-12 w-12 mx-auto mb-4 text-secondary" />
                                    <p>Real-time performance tracking</p>
                                    <p className="text-sm mt-2">Live metrics dashboard would appear here</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default RealTimeAnalytics;
