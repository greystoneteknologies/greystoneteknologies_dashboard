import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Bell, CheckCircle, Clock, Archive, RefreshCw, Download, Filter } from 'lucide-react';
import { toast } from 'sonner';

const AlertCenter = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [alerts, setAlerts] = useState([
        {
            id: 1,
            severity: 'critical',
            title: 'Database Connection Failed',
            description: 'Unable to establish connection to primary database cluster',
            timestamp: '5 minutes ago',
            status: 'active',
            source: 'Database Monitor',
            acknowledged: false
        },
        {
            id: 2,
            severity: 'warning',
            title: 'High Memory Usage',
            description: 'Memory usage exceeded 85% threshold on server-02',
            timestamp: '12 minutes ago',
            status: 'active',
            source: 'System Monitor',
            acknowledged: true
        },
        {
            id: 3,
            severity: 'info',
            title: 'Scheduled Maintenance',
            description: 'System maintenance scheduled for tonight at 2:00 AM',
            timestamp: '1 hour ago',
            status: 'scheduled',
            source: 'Maintenance System',
            acknowledged: true
        },
        {
            id: 4,
            severity: 'critical',
            title: 'API Response Time Degraded',
            description: 'Average response time increased by 300%',
            timestamp: '2 hours ago',
            status: 'investigating',
            source: 'API Monitor',
            acknowledged: false
        }
    ]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    const acknowledgeAlert = (id: number) => {
        setAlerts(prev => prev.map(alert => 
            alert.id === id ? { ...alert, acknowledged: true } : alert
        ));
        toast.success("Alert acknowledged");
    };

    const resolveAlert = (id: number) => {
        setAlerts(prev => prev.filter(alert => alert.id !== id));
        toast.success("Alert resolved");
    };

    const handleFilter = () => {
        toast.info("Alert filter panel would open here with severity, status, and date options");
    };

    const handleArchive = () => {
        const archivedCount = alerts.filter(alert => alert.acknowledged).length;
        if (archivedCount > 0) {
            setAlerts(prev => prev.filter(alert => !alert.acknowledged));
            toast.success(`${archivedCount} alerts archived successfully`);
        } else {
            toast.info("No acknowledged alerts to archive");
        }
    };

    const handleExport = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            alerts: alerts,
            statistics: {
                total: alerts.length,
                active: alerts.filter(alert => alert.status === 'active' && !alert.acknowledged).length,
                critical: alerts.filter(alert => alert.severity === 'critical').length,
                acknowledged: alerts.filter(alert => alert.acknowledged).length
            },
            type: 'alert-center-data'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `alert-center-data-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("Alert data exported successfully");
    };

    const getSeverityIcon = (severity: string) => {
        switch (severity) {
            case 'critical': return <AlertTriangle className="h-4 w-4 text-red-400" />;
            case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-400" />;
            default: return <Bell className="h-4 w-4 text-blue-400" />;
        }
    };

    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'critical': return 'border-red-500/20 bg-red-500/10';
            case 'warning': return 'border-yellow-500/20 bg-yellow-500/10';
            default: return 'border-blue-500/20 bg-blue-500/10';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'text-red-400';
            case 'investigating': return 'text-yellow-400';
            case 'scheduled': return 'text-blue-400';
            default: return 'text-slate-400';
        }
    };

    const activeAlerts = alerts.filter(alert => alert.status === 'active' && !alert.acknowledged).length;
    const criticalAlerts = alerts.filter(alert => alert.severity === 'critical' && alert.status === 'active').length;

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <AlertTriangle className="h-8 w-8 text-secondary" />
                        Alert Center
                    </h1>
                    <p className="text-slate-400 mt-1">Centralized alert management and notification system</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleFilter}>
                        <Filter className="h-4 w-4 mr-2" />Filter
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleArchive}>
                        <Archive className="h-4 w-4 mr-2" />Archive
                    </Button>
                    <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExport}>
                        <Download className="h-4 w-4 mr-2" />Export
                    </Button>
                    <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white" onClick={() => toast.info("Checking for new alerts...")}>
                        <RefreshCw className="h-4 w-4 mr-2" />Refresh
                    </Button>
                </div>
            </div>

            {/* Alert Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-red-400" />
                            Critical Alerts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-400">{criticalAlerts}</div>
                        <p className="text-xs text-slate-400 mt-1">Require immediate attention</p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <Bell className="h-4 w-4 text-yellow-400" />
                            Active Alerts
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-400">{activeAlerts}</div>
                        <p className="text-xs text-slate-400 mt-1">Awaiting acknowledgment</p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-400" />
                            Resolved Today
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-400">8</div>
                        <p className="text-xs text-slate-400 mt-1">Successfully resolved</p>
                    </CardContent>
                </Card>

                <Card className="glass-card border-primary/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-white text-sm flex items-center gap-2">
                            <Clock className="h-4 w-4 text-secondary" />
                            Avg Response Time
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white">4.2m</div>
                        <p className="text-xs text-slate-400 mt-1">Time to resolution</p>
                    </CardContent>
                </Card>
            </div>

            {/* Alerts List */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-semibold text-white">Recent Alerts</h2>
                    <div className="flex gap-2">
                        <span className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                            {criticalAlerts} Critical
                        </span>
                        <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                            {activeAlerts} Active
                        </span>
                    </div>
                </div>
                
                {alerts.map((alert) => (
                    <Card key={alert.id} className={`glass-card border ${getSeverityColor(alert.severity)}`}>
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="mt-1">
                                    {getSeverityIcon(alert.severity)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h3 className="text-white font-semibold">{alert.title}</h3>
                                            <p className="text-slate-400 text-sm mt-1">{alert.description}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {!alert.acknowledged && (
                                                <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                                            )}
                                            <span className={`text-xs font-semibold ${getStatusColor(alert.status)}`}>
                                                {alert.status}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 mt-3">
                                        <span className="text-xs text-slate-500 flex items-center gap-1">
                                            <Clock className="h-3 w-3" />
                                            {alert.timestamp}
                                        </span>
                                        <span className="text-xs text-slate-500">
                                            Source: {alert.source}
                                        </span>
                                        <div className="flex gap-2 ml-auto">
                                            {!alert.acknowledged && (
                                                <Button 
                                                    size="sm" 
                                                    variant="outline" 
                                                    className="h-6 text-xs border-primary/30 text-success hover:bg-primary/10"
                                                    onClick={() => acknowledgeAlert(alert.id)}
                                                >
                                                    <CheckCircle className="h-3 w-3 mr-1" />Acknowledge
                                                </Button>
                                            )}
                                            <Button 
                                                size="sm" 
                                                variant="outline" 
                                                className="h-6 text-xs border-primary/30 text-success hover:bg-primary/10"
                                                onClick={() => resolveAlert(alert.id)}
                                            >
                                                <CheckCircle className="h-3 w-3 mr-1" />Resolve
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Alert Configuration */}
            <Card className="glass-card border-primary/20">
                <CardHeader>
                    <CardTitle className="text-white">Alert Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Notification Channels</h3>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Email notifications</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Slack integration</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" />
                                    <span>SMS alerts</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>In-app notifications</span>
                                </label>
                            </div>
                        </div>
                        <div className="p-4 rounded bg-primary/10 border border-primary/20">
                            <h3 className="text-white font-semibold mb-2">Alert Rules</h3>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Auto-acknowledge info alerts</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Escalate critical alerts</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" />
                                    <span>Duplicate alert suppression</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-white">
                                    <input type="checkbox" defaultChecked />
                                    <span>Weekly alert summary</span>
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

export default AlertCenter;
