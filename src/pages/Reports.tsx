import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Download, Filter, Calendar } from "lucide-react";
import { toast } from "sonner";

const mockReports = [
    { id: 1, name: "Q1 2025 Performance Report", date: "2025-04-01", type: "PDF", size: "2.4 MB" },
    { id: 2, name: "Monthly Security Audit - March", date: "2025-03-31", type: "PDF", size: "1.8 MB" },
    { id: 3, name: "User Engagement Analysis", date: "2025-03-28", type: "CSV", size: "4.2 MB" },
    { id: 4, name: "System Health Log", date: "2025-03-25", type: "JSON", size: "850 KB" },
    { id: 5, name: "Financial Overview 2024", date: "2025-01-15", type: "PDF", size: "5.1 MB" },
];

const Reports = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleDownload = (reportName: string, reportType: string) => {
        // Create mock report data based on the report type
        let mockData = '';
        let fileName = '';
        
        if (reportType === 'PDF') {
            // Create a simple text representation of a PDF report
            mockData = `Report: ${reportName}\nGenerated: ${new Date().toISOString()}\n\nThis is a mock PDF report for demonstration purposes.\n\nExecutive Summary:\n- Performance metrics improved by 15%\n- System uptime maintained at 99.9%\n- User satisfaction increased to 4.7/5\n\nDetailed analysis would follow in a real report...`;
            fileName = `${reportName.replace(/\s+/g, '_')}.txt`;
        } else if (reportType === 'CSV') {
            // Create mock CSV data
            mockData = `Metric,Value,Date\nPerformance,85,2025-04-01\nEfficiency,92,2025-04-01\nReliability,98,2025-04-01\nUser Satisfaction,94,2025-04-01`;
            fileName = `${reportName.replace(/\s+/g, '_')}.csv`;
        } else if (reportType === 'JSON') {
            // Create mock JSON data
            mockData = JSON.stringify({
                reportName: reportName,
                generated: new Date().toISOString(),
                metrics: {
                    performance: 85,
                    efficiency: 92,
                    reliability: 98,
                    userSatisfaction: 94
                }
            }, null, 2);
            fileName = `${reportName.replace(/\s+/g, '_')}.json`;
        }
        
        // Create and trigger download
        const dataBlob = new Blob([mockData], { 
            type: reportType === 'CSV' ? 'text/csv' : reportType === 'JSON' ? 'application/json' : 'text/plain' 
        });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success(`${reportName} downloaded successfully`);
    };

    return (
        <div className="flex h-screen w-full bg-gradient-to-br from-slate-900 via-slate-900 to-[#1a2942] relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
                backgroundImage: `linear-gradient(rgba(100, 153, 233, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(100, 153, 233, 0.1) 1px, transparent 1px)`,
                backgroundSize: '100px 100px'
            }} />

            {/* Sidebar */}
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

                <main className="flex-1 p-6 space-y-6 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-[#6499E9]/20 scrollbar-track-transparent">
                    <div className="flex justify-between items-center">
                        <div className="flex flex-col gap-2">
                            <h1 className="text-3xl font-bold text-white">Reports</h1>
                            <p className="text-slate-400">Access and manage your generated reports.</p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="border-[#6499E9]/30 text-[#9EDDFF] hover:bg-[#6499E9]/10">
                                <Filter className="mr-2 h-4 w-4" /> Filter
                            </Button>
                        </div>
                    </div>

                    <Card className="glass-card border-[#6499E9]/20">
                        <CardHeader>
                            <CardTitle className="text-white">Recent Reports</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {mockReports.map((report) => (
                                    <div key={report.id} className="flex items-center justify-between p-4 rounded-lg bg-[#6499E9]/5 border border-[#6499E9]/10 hover:bg-[#6499E9]/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 rounded-lg bg-[#6499E9]/20 text-[#9EDDFF]">
                                                <FileText className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-white">{report.name}</h3>
                                                <div className="flex items-center gap-4 text-sm text-slate-400 mt-1">
                                                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {report.date}</span>
                                                    <span className="px-2 py-0.5 rounded bg-slate-800 text-xs">{report.type}</span>
                                                    <span>{report.size}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="text-[#9EDDFF] hover:text-white hover:bg-[#6499E9]/20"
                                            onClick={() => handleDownload(report.name, report.type)}
                                        >
                                            <Download className="h-4 w-4 mr-2" /> Download
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </div>
    );
};

export default Reports;
