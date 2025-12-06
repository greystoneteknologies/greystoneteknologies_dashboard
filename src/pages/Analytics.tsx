import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { AnomalyChart } from "@/components/dashboard/AnomalyChart";
import { PredictiveChart } from "@/components/dashboard/PredictiveChart";
import { WorkflowScoreCard } from "@/components/dashboard/WorkflowScoreCard";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { useState } from "react";

const Analytics = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
                    <div className="flex flex-col gap-2">
                        <h1 className="text-3xl font-bold text-white">Analytics Overview</h1>
                        <p className="text-slate-400">Deep dive into your system's performance metrics.</p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">
                        <Card className="glass-card border-[#6499E9]/20">
                            <CardHeader>
                                <CardTitle className="text-white">Traffic Trends</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]"><TrendChart /></div>
                            </CardContent>
                        </Card>

                        <Card className="glass-card border-[#6499E9]/20">
                            <CardHeader>
                                <CardTitle className="text-white">Anomaly Detection</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]"><AnomalyChart /></div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        <Card className="glass-card border-[#6499E9]/20 col-span-2">
                            <CardHeader>
                                <CardTitle className="text-white">Predictive Analysis</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]"><PredictiveChart /></div>
                            </CardContent>
                        </Card>

                        <Card className="glass-card border-[#6499E9]/20">
                            <CardHeader>
                                <CardTitle className="text-white">Workflow Efficiency</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <WorkflowScoreCard />
                            </CardContent>
                        </Card>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Analytics;
