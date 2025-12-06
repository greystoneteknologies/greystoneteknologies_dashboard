import { Header } from "@/components/dashboard/Header";
import { KPICard } from "@/components/dashboard/KPICard";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { AnomalyChart } from "@/components/dashboard/AnomalyChart";
import { DatasetsTable } from "@/components/dashboard/DatasetsTable";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { mockKPIs } from "@/lib/mockData";
import { Database, Lightbulb, AlertTriangle, Activity } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-6 py-8">
        {/* KPIs Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Total Datasets"
            value={mockKPIs.totalDatasets}
            icon={Database}
            trend={{ value: 12, isPositive: true }}
            delay={0}
          />
          <KPICard
            title="AI Insights Generated"
            value={mockKPIs.totalInsights}
            icon={Lightbulb}
            trend={{ value: 8, isPositive: true }}
            delay={100}
          />
          <KPICard
            title="Active Alerts"
            value={mockKPIs.activeAlerts}
            icon={AlertTriangle}
            delay={200}
          />
          <KPICard
            title="System Uptime"
            value={`${mockKPIs.systemUptime}%`}
            icon={Activity}
            trend={{ value: 0.2, isPositive: true }}
            delay={300}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TrendChart />
          <AnomalyChart />
        </div>

        {/* Data Tables and Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <DatasetsTable />
          </div>
          <div>
            <ActivityFeed />
          </div>
        </div>

        {/* Insights Section */}
        <div className="mb-8">
          <InsightsPanel />
        </div>
      </main>
    </div>
  );
};

export default Index;
