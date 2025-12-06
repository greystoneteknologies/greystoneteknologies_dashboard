import { useEffect, useState } from 'react';
import { Header } from '@/components/dashboard/Header';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { KPICard } from '@/components/dashboard/KPICard';
import { TrendChart } from '@/components/dashboard/TrendChart';
import { AnomalyChart } from '@/components/dashboard/AnomalyChart';
import { PredictiveChart } from '@/components/dashboard/PredictiveChart';
import { WorkflowScoreCard } from '@/components/dashboard/WorkflowScoreCard';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { InsightsPanel } from '@/components/dashboard/InsightsPanel';
import { DatasetsTable } from '@/components/dashboard/DatasetsTable';
import { DataUploadModal } from '@/components/dashboard/DataUploadModal';
import { ExportReportModal } from '@/components/dashboard/ExportReportModal';
import { InsightGenerator } from '@/components/dashboard/InsightGenerator';
import { RealTimeAnomalyDetection } from '@/components/dashboard/RealTimeAnomalyDetection';
import { DatasetVisualizer } from '@/components/dashboard/DatasetVisualizer';
import { AIReportGenerator } from '@/components/dashboard/AIReportGenerator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Plus, Upload, Database, Activity, AlertCircle, BarChart2, Download, Filter, Brain, Shield, FileText, TrendingUp, Zap } from 'lucide-react';
import { toast } from 'sonner';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [isLoading, setIsLoading] = useState(true);
    const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [metrics, setMetrics] = useState({
        totalDatasets: 0,
        anomaliesDetected: 0,
        dataProcessed: 0,
        predictionAccuracy: 0,
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setMetrics({
                totalDatasets: 24,
                anomaliesDetected: 5,
                dataProcessed: 12453,
                predictionAccuracy: 92.5,
            });
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="flex h-screen w-full bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: `linear-gradient(rgba(11, 102, 106, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(11, 102, 106, 0.1) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }} />
            <div className="absolute -right-1/4 -top-1/4 w-2/3 h-2/3 rounded-full bg-primary/20 filter blur-3xl animate-pulse pointer-events-none" />
            <div className="absolute -left-1/4 -bottom-1/4 w-1/2 h-1/2 rounded-full bg-secondary/15 filter blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

            {/* Sidebar - Desktop & Mobile */}
            <div className={`
                fixed inset-y-0 left-0 z-50 h-full transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
                ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
            </div>

            {/* Mobile Overlay */}
            {mobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}

            <div className="flex-1 flex flex-col min-w-0 relative z-10 h-full">
                <Header onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />

                <main className="flex-1 p-2 sm:p-3 space-y-2 sm:space-y-3 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                        <KPICard title="Total Datasets" value={metrics.totalDatasets} icon={<Database className="h-5 w-5" />} trend="+12% from last month" loading={isLoading} />
                        <KPICard title="Anomalies Detected" value={metrics.anomaliesDetected} icon={<AlertCircle className="h-5 w-5" />} trend="+2 from yesterday" loading={isLoading} variant="destructive" />
                        <KPICard title="Data Processed" value={metrics.dataProcessed.toLocaleString()} icon={<Activity className="h-5 w-5" />} trend="+2.5% from last week" loading={isLoading} />
                        <KPICard title="Prediction Accuracy" value={`${metrics.predictionAccuracy}%`} icon={<BarChart2 className="h-5 w-5" />} trend="+3.2% from last month" loading={isLoading} />
                    </div>

                    {/* Main Content - Responsive Grid */}
                    <div className="grid gap-2 sm:gap-3 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_400px]">
                        {/* Left Column */}
                        <div className="space-y-3 min-w-0">
                            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-3">
                                <div className="flex flex-col sm:flex-row gap-2 justify-between items-start sm:items-center">
                                    <TabsList className="glass-card p-1 w-full sm:w-auto overflow-x-auto">
                                        <TabsTrigger value="overview" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">Overview</TabsTrigger>
                                        <TabsTrigger value="analytics" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">Analytics</TabsTrigger>
                                        <TabsTrigger value="predictions" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">Predictions</TabsTrigger>
                                        <TabsTrigger value="insights" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">AI Insights</TabsTrigger>
                                        <TabsTrigger value="datasets" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">Datasets</TabsTrigger>
                                        <TabsTrigger value="reports" className="data-[state=active]:bg-primary/20 data-[state=active]:text-success text-xs whitespace-nowrap">Reports</TabsTrigger>
                                    </TabsList>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="h-7 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Filter options coming soon")}>
                                            <Filter className="h-3 w-3 mr-1" />Filter
                                        </Button>
                                        <Button variant="outline" size="sm" className="h-7 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => setIsExportModalOpen(true)}>
                                            <Download className="h-3 w-3 mr-1" />Export
                                        </Button>
                                    </div>
                                </div>

                                <TabsContent value="overview" className="space-y-3 mt-0">
                                    <Card className="glass-card border-primary/20">
                                        <CardHeader className="pb-2"><CardTitle className="text-white text-sm">Performance Trends</CardTitle></CardHeader>
                                        <CardContent className="pt-0"><div className="h-[240px]"><TrendChart /></div></CardContent>
                                    </Card>
                                    <Card className="glass-card border-primary/20">
                                        <CardHeader className="pb-2">
                                            <div className="flex justify-between items-center">
                                                <CardTitle className="text-white text-sm">Anomaly Detection</CardTitle>
                                                <Button variant="outline" size="sm" className="h-6 text-xs px-2 border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Viewing all anomalies")}>
                                                    <AlertCircle className="mr-1 h-3 w-3" />View All
                                                </Button>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0"><div className="h-[200px]"><AnomalyChart /></div></CardContent>
                                    </Card>
                                </TabsContent>

                                <TabsContent value="analytics" className="mt-0 space-y-3">
                                    <Card className="glass-card border-primary/20">
                                        <CardHeader className="pb-2"><CardTitle className="text-white text-sm">Workflow Efficiency</CardTitle></CardHeader>
                                        <CardContent className="pt-0"><WorkflowScoreCard /></CardContent>
                                    </Card>
                                    <div className="grid grid-cols-2 gap-3">
                                        <Card className="glass-card border-primary/20">
                                            <CardHeader className="pb-2"><CardTitle className="text-white text-xs">Data Quality</CardTitle></CardHeader>
                                            <CardContent className="pt-0 text-center py-3">
                                                <div className="text-2xl font-bold text-success">98.5%</div>
                                                <p className="text-xs text-slate-400 mt-1">High Quality</p>
                                            </CardContent>
                                        </Card>
                                        <Card className="glass-card border-primary/20">
                                            <CardHeader className="pb-2"><CardTitle className="text-white text-xs">Processing Speed</CardTitle></CardHeader>
                                            <CardContent className="pt-0 text-center py-3">
                                                <div className="text-2xl font-bold text-secondary">1.2s</div>
                                                <p className="text-xs text-slate-400 mt-1">Avg Latency</p>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </TabsContent>

                                <TabsContent value="predictions" className="mt-0">
                                    <Card className="glass-card border-primary/20">
                                        <CardHeader className="pb-2">
                                            <div className="flex justify-between items-center">
                                                <CardTitle className="text-white text-sm">Future Forecast</CardTitle>
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-success border border-primary/30">92% Confidence</span>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <div className="h-[300px]"><PredictiveChart /></div>
                                            <div className="mt-3 grid grid-cols-3 gap-2">
                                                <div className="p-2 rounded bg-primary/10 border border-primary/20">
                                                    <p className="text-xs text-slate-400">Next Month</p>
                                                    <p className="text-base font-bold text-white">4,500</p>
                                                    <p className="text-xs text-success">+12%</p>
                                                </div>
                                                <div className="p-2 rounded bg-primary/10 border border-primary/20">
                                                    <p className="text-xs text-slate-400">Q3 Forecast</p>
                                                    <p className="text-base font-bold text-white">14,200</p>
                                                    <p className="text-xs text-success">+8%</p>
                                                </div>
                                                <div className="p-2 rounded bg-primary/10 border border-primary/20">
                                                    <p className="text-xs text-slate-400">Year End</p>
                                                    <p className="text-base font-bold text-white">52,000</p>
                                                    <p className="text-xs text-success">+15%</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </TabsContent>

                                <TabsContent value="insights" className="mt-0 space-y-2 sm:space-y-3">
                                    <div className="grid gap-2 sm:gap-3 lg:grid-cols-2 xl:grid-cols-2">
                                        <InsightGenerator />
                                        <RealTimeAnomalyDetection />
                                    </div>
                                </TabsContent>

                                <TabsContent value="datasets" className="mt-0">
                                    <DatasetVisualizer />
                                </TabsContent>

                                <TabsContent value="reports" className="mt-0">
                                    <AIReportGenerator />
                                </TabsContent>
                            </Tabs>
                        </div>

                        {/* Right Column - Responsive Sidebar */}
                        <div className="space-y-2 sm:space-y-3 min-w-0 lg:w-full xl:w-full">
                            <Card className="glass-card border-primary/20">
                                <CardHeader className="pb-2"><CardTitle className="text-white text-sm">AI Insights</CardTitle></CardHeader>
                                <CardContent className="pt-0"><InsightsPanel /></CardContent>
                            </Card>
                            <Card className="glass-card border-primary/20">
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-center">
                                        <CardTitle className="text-white text-sm">Recent Activity</CardTitle>
                                        <Button variant="ghost" size="sm" className="h-6 text-xs px-2 text-slate-400 hover:text-white hover:bg-primary/10" onClick={() => toast.info("Viewing full activity log")}>View All</Button>
                                    </div>
                                </CardHeader>
                                <CardContent className="pt-0"><ActivityFeed /></CardContent>
                            </Card>
                            
                            {/* Quick Actions Panel */}
                            <Card className="glass-card border-primary/20">
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-white text-sm flex items-center gap-2">
                                        <Zap className="h-4 w-4 text-secondary" />
                                        Quick Actions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pt-0 space-y-2">
                                    <Button size="sm" variant="outline" className="w-full h-8 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Starting live analytics demo...")}>
                                        <Activity className="h-3 w-3 mr-1" />Live Analytics Demo
                                    </Button>
                                    <Button size="sm" variant="outline" className="w-full h-8 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Launching insight generator...")}>
                                        <Brain className="h-3 w-3 mr-1" />Generate Insights
                                    </Button>
                                    <Button size="sm" variant="outline" className="w-full h-8 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Previewing predictive trends...")}>
                                        <TrendingUp className="h-3 w-3 mr-1" />Trend Preview
                                    </Button>
                                    <Button size="sm" variant="outline" className="w-full h-8 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => toast.info("Enabling real-time monitoring...")}>
                                        <Shield className="h-3 w-3 mr-1" />Anomaly Monitor
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>

                    {/* Datasets */}
                    <Card className="glass-card border-primary/20">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-center">
                                <CardTitle className="text-secondary text-sm font-semibold">Your Datasets</CardTitle>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" className="h-7 text-xs border-primary/30 text-success hover:bg-primary/10" onClick={() => setIsUploadModalOpen(true)}>
                                        <Upload className="h-3 w-3 mr-1" />Upload
                                    </Button>
                                    <Button size="sm" className="h-7 text-xs bg-gradient-to-r from-primary to-secondary text-white" onClick={() => setIsUploadModalOpen(true)}>
                                        <Plus className="mr-1 h-3 w-3" />New Dataset
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-0"><DatasetsTable /></CardContent>
                    </Card>
                </main>
            </div>

            <DataUploadModal isOpen={isUploadModalOpen} onClose={() => setIsUploadModalOpen(false)} />
            <ExportReportModal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} />
        </div>
    );
};

export default Dashboard;
