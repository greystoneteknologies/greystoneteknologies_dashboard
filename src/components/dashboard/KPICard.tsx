import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string | { value: number; isPositive: boolean };
  delay?: number;
  loading?: boolean;
  variant?: 'default' | 'destructive' | 'success' | 'warning';
}

export const KPICard = ({
  title,
  value,
  icon,
  trend,
  delay = 0,
  loading = false,
  variant = 'default'
}: KPICardProps) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'destructive':
        return 'border-red-500/30 hover:border-red-500/50 hover:shadow-red-500/20';
      case 'success':
        return 'border-success/30 hover:border-success/50 hover:shadow-success/20';
      case 'warning':
        return 'border-amber-500/30 hover:border-amber-500/50 hover:shadow-amber-500/20';
      default:
        return 'border-primary/30 hover:border-secondary/50 hover:shadow-primary/20';
    }
  };

  const getIconBgColor = () => {
    switch (variant) {
      case 'destructive':
        return 'bg-red-500/10 text-red-400';
      case 'success':
        return 'bg-success/10 text-success';
      case 'warning':
        return 'bg-amber-500/10 text-amber-400';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  const renderTrend = () => {
    if (!trend) return null;

    if (typeof trend === 'string') {
      return (
        <div className="text-sm text-slate-400 mt-1">
          {trend}
        </div>
      );
    }

    return (
      <div className={`flex items-center gap-1 text-sm font-medium ${trend.isPositive ? 'text-success' : 'text-red-400'}`}>
        <span>{trend.isPositive ? '↑' : '↓'}</span>
        <span>{Math.abs(trend.value)}%</span>
      </div>
    );
  };

  return (
    <Card
      className={`glass-card glass-card-hover p-6 animate-slide-up ${getVariantClasses()}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">{title}</p>
            <div className={`p-2 rounded-lg ${getIconBgColor()}`}>
              {icon}
            </div>
          </div>
          {loading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-3/4 bg-slate-700 animate-shimmer" />
              <Skeleton className="h-4 w-1/2 bg-slate-700" />
            </div>
          ) : (
            <>
              <p className="text-4xl font-bold text-white animate-count-up">{value}</p>
              {renderTrend()}
            </>
          )}
        </div>
      </div>
    </Card>
  );
};
