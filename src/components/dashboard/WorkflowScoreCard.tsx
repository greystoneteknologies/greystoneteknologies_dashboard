import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, CheckCircle, AlertTriangle } from "lucide-react";

export const WorkflowScoreCard = () => {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <Card className="glass-card border-primary/20">
                <CardHeader className="pb-2">
                    <CardTitle className="text-white text-base">Efficiency Score</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-4xl font-bold text-white">87<span className="text-xl text-slate-400">/100</span></span>
                        <div className="flex items-center text-success bg-success/10 px-2 py-1 rounded-full text-xs">
                            <ArrowUpRight className="w-3 h-3 mr-1" />
                            +5.2%
                        </div>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-primary to-secondary w-[87%]" />
                    </div>
                    <p className="text-xs text-slate-400 mt-3">Top 15% of industry benchmarks</p>
                </CardContent>
            </Card>

            <Card className="glass-card border-primary/20">
                <CardHeader className="pb-2">
                    <CardTitle className="text-white text-base">Resource Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-4xl font-bold text-white">92<span className="text-xl text-slate-400">%</span></span>
                        <div className="flex items-center text-success bg-success/10 px-2 py-1 rounded-full text-xs">
                            <ArrowUpRight className="w-3 h-3 mr-1" />
                            +2.1%
                        </div>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-secondary to-accent w-[92%]" />
                    </div>
                    <p className="text-xs text-slate-400 mt-3">Optimal resource allocation</p>
                </CardContent>
            </Card>

            <div className="md:col-span-2 grid gap-3">
                <div className="glass-card p-3 rounded-lg border-l-4 border-success flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                    <div>
                        <h4 className="text-white text-sm font-medium">Workflow Optimized</h4>
                        <p className="text-xs text-slate-400">Data processing pipeline is running at peak efficiency.</p>
                    </div>
                </div>
                <div className="glass-card p-3 rounded-lg border-l-4 border-amber-500 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                    <div>
                        <h4 className="text-white text-sm font-medium">Optimization Opportunity</h4>
                        <p className="text-xs text-slate-400">Storage utilization can be reduced by archiving old datasets.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
