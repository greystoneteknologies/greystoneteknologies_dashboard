import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, BarChart3, PieChart, TrendingUp, RefreshCw, Download, Settings } from 'lucide-react';
import { toast } from 'sonner';

const TrendVisualizer = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [selectedChart, setSelectedChart] = useState('line');
    const [chartData, setChartData] = useState({
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Performance',
                data: [65, 72, 78, 85, 89, 92],
                color: 'text-secondary'
            },
            {
                label: 'Efficiency',
                data: [70, 75, 82, 88, 91, 95],
                color: 'text-success'
            }
        ]
    });

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleChartTypeChange = (type: string) => {
        setSelectedChart(type);
        toast.info(`Switching to ${type} chart view...`);
    };

    const handleRefresh = () => {
        setIsLoading(true);
        toast.info("Updating chart data...");
        setTimeout(() => {
            setChartData(prev => ({
                ...prev,
                datasets: prev.datasets.map(dataset => ({
                    ...dataset,
                    data: dataset.data.map(value => 
                        Math.max(0, Math.min(100, value + Math.floor(Math.random() * 20 - 10)))
                    )
                }))
            }));
            setIsLoading(false);
            toast.success("Chart data updated");
        }, 1500);
    };

    const chartTypes = [
        { id: 'line', name: 'Line Chart', icon: LineChart },
        { id: 'bar', name: 'Bar Chart', icon: BarChart3 },
        { id: 'pie', name: 'Pie Chart', icon: PieChart },
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <LineChart className="h-8 w-8 text-secondary" />
                            Trend Visualizer
                        </h1>
                        <p className="text-slate-400 mt-1">Interactive performance trend visualization tools</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10">
                            <Settings className="h-4 w-4 mr-2" />Configure
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10">
                            <Download className="h-4 w-4 mr-2" />Export
                        </Button>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={handleRefresh}>
                        <RefreshCw className="h-4 w-4 mr-2" />Refresh
                    </Button>
                </div>
                </div>
            </div>

            {/* Chart Type Selector */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white">Chart Type</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2">
                        {chartTypes.map((type) => {
                            const Icon = type.icon;
                            return (
                                <Button
                                    key={type.id}
                                    variant={selectedChart === type.id ? "default" : "outline"}
                                    size="sm"
                                    className={selectedChart === type.id 
                                        ? "bg-primary/20 text-secondary border-secondary" 
                                        : "border-primary/30 text-success hover:bg-primary/10"
                                    }
                                    onClick={() => handleChartTypeChange(type.id)}
                                >
                                    <Icon className="h-4 w-4 mr-2" />
                                    {type.name}
                                </Button>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Main Chart Area */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-white">Performance Trends Visualization</CardTitle>
                        <div className="flex gap-2">
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-success border border-primary/30">
                                Live Data
                            </span>
                            <span className="text-xs px-2 py-1 rounded-full bg-primary/20 text-secondary border border-primary/30">
                                Last 6 Months
                            </span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="h-[400px] flex items-center justify-center text-slate-400">
                        <div className="text-center">
                            {selectedChart === 'line' && <LineChart className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />}
                            {selectedChart === 'bar' && <BarChart3 className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />}
                            {selectedChart === 'pie' && <PieChart className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />}
                            <p>Interactive {chartTypes.find(t => t.id === selectedChart)?.name.toLowerCase()}</p>
                            <p className="text-sm mt-2">Dynamic chart visualization would appear here</p>
                            <div className="mt-4 space-y-2">
                                {chartData.datasets.map((dataset, index) => (
                                    <div key={index} className="flex items-center justify-center gap-2 text-xs">
                                        <div className={`w-3 h-3 rounded-full ${dataset.color === 'text-secondary' ? 'bg-secondary' : 'bg-success'}`} />
                                        <span>{dataset.label}: {dataset.data.join(', ')}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Chart Controls */}
            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">Data Controls</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="text-sm text-slate-400 block mb-2">Time Range</label>
                            <select className="w-full p-2 rounded bg-primary/10 border border-primary/20 text-white text-sm">
                                <option>Last 7 days</option>
                                <option>Last 30 days</option>
                                <option>Last 6 months</option>
                                <option>Last year</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-sm text-slate-400 block mb-2">Metrics</label>
                            <div className="space-y-2">
                                {chartData.datasets.map((dataset, index) => (
                                    <label key={index} className="flex items-center gap-2 text-sm text-white">
                                        <input type="checkbox" defaultChecked className="rounded" />
                                        <span>{dataset.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">Chart Statistics</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Average Performance</span>
                                <span className="text-white font-semibold">83.5%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Peak Value</span>
                                <span className="text-white font-semibold">95%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Growth Rate</span>
                                <span className="text-white font-semibold">+12.3%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-400">Data Points</span>
                                <span className="text-white font-semibold">1,247</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default TrendVisualizer;
