import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, LineChart, BarChart3, RefreshCw, Download, Calendar } from 'lucide-react';
import { toast } from 'sonner';

const PerformanceTrends = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [trends, setTrends] = useState({
        performance: 85,
        efficiency: 92,
        throughput: 78,
        reliability: 95,
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleRefresh = () => {
        setIsLoading(true);
        toast.info("Updating trend analysis...");
        setTimeout(() => {
            setTrends(prev => ({
                performance: Math.min(100, prev.performance + Math.floor(Math.random() * 10 - 5)),
                efficiency: Math.min(100, prev.efficiency + Math.floor(Math.random() * 10 - 5)),
                throughput: Math.min(100, prev.throughput + Math.floor(Math.random() * 10 - 5)),
                reliability: Math.min(100, prev.reliability + Math.floor(Math.random() * 5)),
            }));
            setIsLoading(false);
            toast.success("Trends updated successfully");
        }, 1500);
    };

    const handleDateRange = () => {
        toast.info("Date range picker would open here for selecting custom time periods");
    };

    const handleExport = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            trends: trends,
            type: 'performance-trends'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `performance-trends-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("Performance trends exported successfully");
    };

    const getTrendColor = (value: number) => {
        if (value >= 90) return 'text-green-400';
        if (value >= 75) return 'text-yellow-400';
        return 'text-red-400';
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <TrendingUp className="h-8 w-8 text-secondary" />
                            Performance Trends
                        </h1>
                        <p className="text-slate-400 mt-1">Analyze performance trends and patterns over time</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleDateRange}>
                            <Calendar className="h-4 w-4 mr-2" />Date Range
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExport}>
                            <Download className="h-4 w-4 mr-2" />Export
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={handleRefresh}>
                            <RefreshCw className="h-4 w-4 mr-2" />Refresh
                        </Button>
                    </div>
                </div>

            {/* Trend Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <LineChart className="h-4 w-4 text-secondary" />
                            Performance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${getTrendColor(trends.performance)}`}>
                            {isLoading ? "..." : `${trends.performance}%`}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Overall performance</p>
                        <div className="mt-2 h-1 bg-primary/20 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                                style={{ width: `${trends.performance}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-secondary" />
                            Efficiency
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${getTrendColor(trends.efficiency)}`}>
                            {isLoading ? "..." : `${trends.efficiency}%`}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Resource efficiency</p>
                        <div className="mt-2 h-1 bg-primary/20 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                                style={{ width: `${trends.efficiency}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <BarChart3 className="h-4 w-4 text-secondary" />
                            Throughput
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${getTrendColor(trends.throughput)}`}>
                            {isLoading ? "..." : `${trends.throughput}%`}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Data throughput</p>
                        <div className="mt-2 h-1 bg-primary/20 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                                style={{ width: `${trends.throughput}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-secondary" />
                            Reliability
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className={`text-2xl font-bold ${getTrendColor(trends.reliability)}`}>
                            {isLoading ? "..." : `${trends.reliability}%`}
                        </div>
                        <p className="text-xs text-slate-400 mt-1">System reliability</p>
                        <div className="mt-2 h-1 bg-primary/20 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                                style={{ width: `${trends.reliability}%` }}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Trend Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">Performance Over Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] flex items-center justify-center text-slate-400">
                            <div className="text-center">
                                <LineChart className="h-12 w-12 mx-auto mb-4 text-secondary" />
                                <p>Performance trend visualization</p>
                                <p className="text-sm mt-2">Interactive line chart would appear here</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">Comparative Analysis</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] flex items-center justify-center text-slate-400">
                            <div className="text-center">
                                <BarChart3 className="h-12 w-12 mx-auto mb-4 text-secondary" />
                                <p>Comparative trend analysis</p>
                                <p className="text-sm mt-2">Multi-metric comparison chart would appear here</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Trend Summary */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white">Trend Summary</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Key Insights</h3>
                            <ul className="text-sm text-slate-400 space-y-1">
                                <li>• Performance improved by 12% this month</li>
                                <li>• Efficiency at highest level in 6 months</li>
                                <li>• Throughput shows consistent growth</li>
                            </ul>
                        </div>
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Predictions</h3>
                            <ul className="text-sm text-slate-400 space-y-1">
                                <li>• Expected 8% growth next quarter</li>
                                <li>• Peak performance predicted in 2 weeks</li>
                                <li>• Resource optimization needed by month end</li>
                            </ul>
                        </div>
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Recommendations</h3>
                            <ul className="text-sm text-slate-400 space-y-1">
                                <li>• Scale resources during peak hours</li>
                                <li>• Optimize data processing pipeline</li>
                                <li>• Implement predictive maintenance</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
            </div>
        </DashboardLayout>
    );
};

export default PerformanceTrends;
