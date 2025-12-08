import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, AlertTriangle, CheckCircle, Clock, RefreshCw, Download, Eye } from 'lucide-react';
import { toast } from 'sonner';

const AnomalyDetection = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [anomalies, setAnomalies] = useState([
        {
            id: 1,
            type: 'critical',
            title: 'Unusual CPU Spike',
            description: 'CPU usage exceeded 90% for 5 consecutive minutes',
            timestamp: '2 minutes ago',
            status: 'active',
            confidence: 95
        },
        {
            id: 2,
            type: 'warning',
            title: 'Memory Leak Detected',
            description: 'Gradual memory increase observed in application pool',
            timestamp: '15 minutes ago',
            status: 'investigating',
            confidence: 87
        },
        {
            id: 3,
            type: 'info',
            title: 'Network Latency Anomaly',
            description: 'Response times 200% higher than baseline',
            timestamp: '1 hour ago',
            status: 'resolved',
            confidence: 92
        }
    ]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const handleScan = () => {
        toast.info("Starting anomaly detection scan...");
        setTimeout(() => {
            const newAnomaly = {
                id: anomalies.length + 1,
                type: 'warning',
                title: 'New Pattern Detected',
                description: 'AI identified unusual data flow pattern',
                timestamp: 'Just now',
                status: 'active',
                confidence: 89
            };
            setAnomalies([newAnomaly, ...anomalies]);
            toast.success("Scan completed. New anomaly detected.");
        }, 2000);
    };

    const handleExport = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            anomalies: anomalies,
            type: 'anomaly-detection-report'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `anomaly-detection-report-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("Anomaly detection report exported successfully");
    };

    const getAnomalyIcon = (type: string) => {
        switch (type) {
            case 'critical': return <AlertTriangle className="h-4 w-4 text-red-400" />;
            case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
            default: return <Eye className="h-4 w-4 text-blue-400" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'text-red-400';
            case 'investigating': return 'text-yellow-400';
            case 'resolved': return 'text-green-400';
            default: return 'text-slate-400';
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'critical': return 'border-red-500/20 bg-red-500/10';
            case 'warning': return 'border-yellow-500/20 bg-yellow-500/10';
            default: return 'border-blue-500/20 bg-blue-500/10';
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Shield className="h-8 w-8 text-secondary" />
                        Anomaly Detection
                    </h1>
                    <p className="text-slate-400 mt-1">Automated anomaly detection and alerting system</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExport}>
                        <Download className="h-4 w-4 mr-2" />Export Report
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={handleScan}>
                        <RefreshCw className="h-4 w-4 mr-2" />Run Scan
                    </Button>
                </div>
            </div>

            {/* Detection Status */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                        <Shield className="h-5 w-5 text-secondary" />
                        Detection System Status
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <div className="text-2xl font-bold text-green-400">Active</div>
                            <p className="text-xs text-slate-400 mt-1">System Status</p>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white">{anomalies.filter(a => a.status === 'active').length}</div>
                            <p className="text-xs text-slate-400 mt-1">Active Anomalies</p>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white">94.2%</div>
                            <p className="text-xs text-slate-400 mt-1">Detection Accuracy</p>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-white">24/7</div>
                            <p className="text-xs text-slate-400 mt-1">Monitoring</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Anomalies List */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-white">Detected Anomalies</h2>
                {anomalies.map((anomaly) => (
                    <Card key={anomaly.id} className={`glass-card border ${getTypeColor(anomaly.type)}`}>
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="mt-1">
                                    {getAnomalyIcon(anomaly.type)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-white font-semibold">{anomaly.title}</h3>
                                            <p className="text-slate-400 text-sm mt-1">{anomaly.description}</p>
                                        </div>
                                        <span className={`text-xs font-semibold ${getStatusColor(anomaly.status)}`}>
                                            {anomaly.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 mt-3">
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {anomaly.timestamp}
                                        </span>
                                        <span className="text-xs text-slate-500">
                                            {anomaly.confidence}% Confidence
                                        </span>
                                        <Button size="sm" variant="outline" className="h-6 text-xs border-primary/30 text-success hover:bg-primary/10">
                                            <Eye className="h-3 w-3 mr-1" />Investigate
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Detection Visualization */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white">Anomaly Detection Visualization</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[300px] flex items-center justify-center text-slate-400">
                        <div className="text-center">
                            <Shield className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />
                            <p>Real-time anomaly detection visualization</p>
                            <p className="text-sm mt-2">Live monitoring dashboard would appear here</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Detection Settings */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white">Detection Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Sensitivity Level</h3>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="radio" name="sensitivity" defaultChecked />
                                    <span>High (More detections)</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="radio" name="sensitivity" />
                                    <span>Medium (Balanced)</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="radio" name="sensitivity" />
                                    <span>Low (Fewer false positives)</span>
                                </label>
                            </div>
                        </div>
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Alert Settings</h3>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Email notifications</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Real-time alerts</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" />
                                    <span>Weekly summary reports</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            </div>
        </DashboardLayout>
    );
};

export default AnomalyDetection;
