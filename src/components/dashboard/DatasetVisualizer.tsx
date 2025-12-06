import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Database, Download, Eye, RefreshCw, FileText } from "lucide-react";
import { toast } from "sonner";

interface Dataset {
  id: string;
  name: string;
  type: "sales" | "customer" | "inventory" | "performance";
  size: string;
  records: number;
  lastUpdated: Date;
  completeness: number;
  quality: "excellent" | "good" | "fair" | "poor";
}

const mockDatasets: Dataset[] = [
  {
    id: "1",
    name: "Q3 Sales Data",
    type: "sales",
    size: "2.4 GB",
    records: 125000,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 2),
    completeness: 98,
    quality: "excellent"
  },
  {
    id: "2",
    name: "Customer Analytics",
    type: "customer",
    size: "856 MB",
    records: 45000,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 6),
    completeness: 92,
    quality: "good"
  },
  {
    id: "3",
    name: "Inventory Levels",
    type: "inventory",
    size: "1.2 GB",
    records: 89000,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 30),
    completeness: 87,
    quality: "good"
  },
  {
    id: "4",
    name: "System Performance",
    type: "performance",
    size: "3.1 GB",
    records: 234000,
    lastUpdated: new Date(Date.now() - 1000 * 60 * 60 * 1),
    completeness: 95,
    quality: "excellent"
  }
];

export const DatasetVisualizer = () => {
  const [datasets, setDatasets] = useState<Dataset[]>(mockDatasets);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refreshDatasets = () => {
    setIsRefreshing(true);
    
    setTimeout(() => {
      setDatasets(prev => prev.map(dataset => ({
        ...dataset,
        records: dataset.records + Math.floor(Math.random() * 1000),
        lastUpdated: new Date(),
        completeness: Math.min(100, dataset.completeness + Math.floor(Math.random() * 5))
      })));
      setIsRefreshing(false);
      toast.success("Datasets refreshed successfully!");
    }, 2000);
  };

  const getQualityColor = (quality: Dataset["quality"]) => {
    switch (quality) {
      case "excellent": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "good": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "fair": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "poor": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-primary/20 text-primary border-primary/30";
    }
  };

  const getTypeIcon = (type: Dataset["type"]) => {
    switch (type) {
      case "sales": return <BarChart3 className="h-4 w-4" />;
      case "customer": return <FileText className="h-4 w-4" />;
      case "inventory": return <Database className="h-4 w-4" />;
      case "performance": return <BarChart3 className="h-4 w-4" />;
      default: return <Database className="h-4 w-4" />;
    }
  };

  const getCompletenessColor = (completeness: number) => {
    if (completeness >= 95) return "bg-green-500";
    if (completeness >= 85) return "bg-blue-500";
    if (completeness >= 75) return "bg-yellow-500";
    return "bg-red-500";
  };

  const visualizeDataset = (dataset: Dataset) => {
    setSelectedDataset(dataset);
    toast.info(`Visualizing ${dataset.name}...`);
  };

  const downloadDataset = (dataset: Dataset) => {
    toast.success(`Downloading ${dataset.name}...`);
  };

  return (
    <Card className="glass-card border-primary/20">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <CardTitle className="text-white text-sm flex items-center gap-2">
            <Database className="h-4 w-4 text-secondary" />
            Sample Dataset Visualizer
          </CardTitle>
          <Button
            size="sm"
            onClick={refreshDatasets}
            disabled={isRefreshing}
            className="h-7 text-xs bg-primary/20 text-primary border-primary/30 hover:bg-primary/30"
          >
            {isRefreshing ? (
              <>
                <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                Refreshing...
              </>
            ) : (
              <>
                <RefreshCw className="h-3 w-3 mr-1" />
                Refresh
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0 space-y-3">
        {datasets.map((dataset) => (
          <div
            key={dataset.id}
            className={`p-3 rounded-lg border bg-primary/5 border-primary/20 space-y-3 hover:bg-primary/10 transition-colors cursor-pointer ${
              selectedDataset?.id === dataset.id ? "ring-2 ring-secondary" : ""
            }`}
            onClick={() => visualizeDataset(dataset)}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded bg-primary/20 text-primary">
                  {getTypeIcon(dataset.type)}
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{dataset.name}</h4>
                  <p className="text-xs text-slate-400">
                    {dataset.records.toLocaleString()} records • {dataset.size}
                  </p>
                </div>
              </div>
              <Badge className={`text-xs ${getQualityColor(dataset.quality)}`}>
                {dataset.quality}
              </Badge>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400">Data Completeness</span>
                <span className="text-xs font-medium text-white">{dataset.completeness}%</span>
              </div>
              <Progress value={dataset.completeness} className="h-1" />
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Updated {dataset.lastUpdated.toLocaleTimeString()}
              </span>
              <div className="flex gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    visualizeDataset(dataset);
                  }}
                >
                  <Eye className="h-3 w-3" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadDataset(dataset);
                  }}
                >
                  <Download className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        {selectedDataset && (
          <div className="mt-4 p-3 rounded-lg bg-secondary/10 border border-secondary/30">
            <h4 className="text-sm font-medium text-white mb-2">
              Preview: {selectedDataset.name}
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">Type:</span>
                <span className="text-white ml-1 capitalize">{selectedDataset.type}</span>
              </div>
              <div>
                <span className="text-slate-400">Quality:</span>
                <span className="text-white ml-1 capitalize">{selectedDataset.quality}</span>
              </div>
              <div>
                <span className="text-slate-400">Records:</span>
                <span className="text-white ml-1">{selectedDataset.records.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-slate-400">Size:</span>
                <span className="text-white ml-1">{selectedDataset.size}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
