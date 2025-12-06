// Realistic mock data for GreyStone Technologies Analytics Platform

export const mockUser = {
  name: "Alex Chen",
  email: "alex.chen@greystone.com",
  role: "Senior Data Analyst",
  avatar: "AC",
  department: "Operations Analytics",
};

export const mockKPIs = {
  totalDatasets: 47,
  totalInsights: 128,
  activeAlerts: 3,
  systemUptime: 99.7,
  avgProcessingTime: "2.3s",
  dataPointsProcessed: "1.2M",
};

export const mockTrendData = [
  { time: "00:00", value: 145, predicted: 150, anomaly: false },
  { time: "04:00", value: 132, predicted: 135, anomaly: false },
  { time: "08:00", value: 198, predicted: 185, anomaly: true },
  { time: "12:00", value: 210, predicted: 205, anomaly: false },
  { time: "16:00", value: 187, predicted: 190, anomaly: false },
  { time: "20:00", value: 165, predicted: 160, anomaly: false },
];

export const mockAnomalyData = [
  { category: "CPU Load", normal: 65, anomaly: 35 },
  { category: "Memory", normal: 80, anomaly: 20 },
  { category: "Network", normal: 45, anomaly: 55 },
  { category: "Disk I/O", normal: 90, anomaly: 10 },
];

export const mockDatasets = [
  {
    id: "ds_001",
    name: "Operations_Logs_Q1_2025.csv",
    uploadedAt: "2025-01-18T14:32:00Z",
    recordCount: 3847,
    size: "4.2 MB",
    status: "processed",
    stats: { avg: 167, min: 45, max: 312, stdDev: 42.3 },
  },
  {
    id: "ds_002",
    name: "Sensor_Data_Manufacturing_Jan.csv",
    uploadedAt: "2025-01-15T09:15:00Z",
    recordCount: 12450,
    size: "8.7 MB",
    status: "processed",
    stats: { avg: 89, min: 12, max: 287, stdDev: 38.1 },
  },
  {
    id: "ds_003",
    name: "Network_Traffic_Analysis.csv",
    uploadedAt: "2025-01-12T16:48:00Z",
    recordCount: 8932,
    size: "6.1 MB",
    status: "processed",
    stats: { avg: 234, min: 98, max: 456, stdDev: 67.8 },
  },
  {
    id: "ds_004",
    name: "Quality_Metrics_Week_3.csv",
    uploadedAt: "2025-01-10T11:20:00Z",
    recordCount: 2156,
    size: "2.8 MB",
    status: "archived",
    stats: { avg: 94.2, min: 87.3, max: 99.8, stdDev: 3.4 },
  },
];

export const mockInsights = [
  {
    id: "ins_001",
    title: "Performance Spike Detected",
    summary: "System throughput increased 27% during peak hours (08:00-12:00). Anomaly detected at 08:00 with sustained elevated performance.",
    severity: "info",
    timestamp: "2 hours ago",
    category: "performance",
  },
  {
    id: "ins_002",
    title: "Network Anomaly Pattern",
    summary: "Unusual network traffic pattern identified. 55% of traffic samples flagged as anomalous, suggesting potential load imbalance or configuration drift.",
    severity: "warning",
    timestamp: "5 hours ago",
    category: "network",
  },
  {
    id: "ins_003",
    title: "Predictive Maintenance Alert",
    summary: "Sensor data from Manufacturing Unit 3 shows degradation trend. Predicted failure probability: 12% within next 72 hours.",
    severity: "error",
    timestamp: "1 day ago",
    category: "maintenance",
  },
  {
    id: "ins_004",
    title: "Quality Improvement Trend",
    summary: "Quality metrics show consistent improvement over the past 2 weeks. Average quality score increased from 94.2% to 96.8%.",
    severity: "success",
    timestamp: "2 days ago",
    category: "quality",
  },
];

export const mockActivities = [
  {
    id: "act_001",
    type: "upload",
    description: "Uploaded dataset: Operations_Logs_Q1_2025.csv",
    timestamp: "2025-01-18T14:32:00Z",
    user: "Alex Chen",
  },
  {
    id: "act_002",
    type: "insight",
    description: "Generated insight: Performance Spike Detected",
    timestamp: "2025-01-18T12:15:00Z",
    user: "System",
  },
  {
    id: "act_003",
    type: "dashboard",
    description: "Viewed analytics dashboard",
    timestamp: "2025-01-18T09:45:00Z",
    user: "Alex Chen",
  },
  {
    id: "act_004",
    type: "alert",
    description: "Acknowledged alert: Network Anomaly Pattern",
    timestamp: "2025-01-17T16:30:00Z",
    user: "Alex Chen",
  },
  {
    id: "act_005",
    type: "export",
    description: "Exported report: Monthly Analytics Summary",
    timestamp: "2025-01-17T14:20:00Z",
    user: "Alex Chen",
  },
  {
    id: "act_006",
    type: "upload",
    description: "Uploaded dataset: Sensor_Data_Manufacturing_Jan.csv",
    timestamp: "2025-01-15T09:15:00Z",
    user: "Alex Chen",
  },
];

export const mockSystemMetrics = {
  cpuUsage: 67,
  memoryUsage: 82,
  activeProcesses: 24,
  queuedJobs: 3,
  completedToday: 156,
  avgResponseTime: 245,
};
