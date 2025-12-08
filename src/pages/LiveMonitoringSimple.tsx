import React from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Monitor, Settings, Download, AlertCircle, Activity } from 'lucide-react';
import { toast } from 'sonner';

const LiveMonitoring = () => {
    const [isMonitoring, setIsMonitoring] = React.useState(true);

    const toggleMonitoring = () => {
        setIsMonitoring(!isMonitoring);
        toast.info(isMonitoring ? "Monitoring paused" : "Monitoring resumed");
    };

    const handleConfigure = () => {
        toast.info("Configuration panel would open here for monitoring settings");
    };

    const handleExportData = () => {
        const exportData = {
            timestamp: new Date().toISOString(),
            monitoringStatus: isMonitoring ? "active" : "paused",
            type: 'live-monitoring-data'
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `live-monitoring-data-${Date.now()}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success("Monitoring data exported successfully");
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <Monitor className="h-8 w-8 text-secondary" />
                            Live Monitoring
                        </h1>
                        <p className="text-slate-400 mt-1">Real-time system monitoring and performance tracking</p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleConfigure}>
                            <Settings className="h-4 w-4 mr-2" />Configure
                        </Button>
                        <Button variant="outline" size="sm" className="border-primary/30 text-success hover:bg-primary/10" onClick={handleExportData}>
                            <Download className="h-4 w-4 mr-2" />Export Data
                        </Button>
                        <Button 
                            size="sm" 
                            className={isMonitoring ? "bg-red-500/20 text-red-400 border-red-500/30" : "bg-gradient-to-r from-primary to-secondary text-white"}
                            onClick={toggleMonitoring}
                        >
                            {isMonitoring ? <AlertCircle className="h-4 w-4 mr-2" /> : <Activity className="h-4 w-4 mr-2" />}
                            {isMonitoring ? 'Pause' : 'Resume'}
                        </Button>
                    </div>
                </div>

                <Card className="glass-card border-primary/20">
                    <CardHeader>
                        <CardTitle className="text-white">System Status</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-center py-8">
                            <Monitor className="h-12 w-12 mx-auto mb-4 text-secondary animate-pulse" />
                            <p className="text-slate-400">Live monitoring dashboard</p>
                            <p className="text-sm text-slate-500 mt-2">Real-time metrics would appear here</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </DashboardLayout>
    );
};

export default LiveMonitoring;
