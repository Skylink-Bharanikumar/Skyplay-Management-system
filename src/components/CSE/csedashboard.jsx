import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

// Sample data - you can replace this with actual data from your components
const demoCSEs = [
  { id: "CSE001", name: "Rajesh Kumar", zone: "North Zone", district: "Delhi Central" },
  { id: "CSE002", name: "Priya Sharma", zone: "South Zone", district: "Bangalore South" },
  { id: "CSE003", name: "Amit Patel", zone: "East Zone", district: "Kolkata East" },
  { id: "CSE004", name: "Sneha Reddy", zone: "West Zone", district: "Mumbai West" },
  { id: "CSE005", name: "Vikram Singh", zone: "Central Zone", district: "Hyderabad Central" },
  { id: "CSE006", name: "Anjali Mehta", zone: "North Zone", district: "Delhi North" },
];

const mockActivities = [
  {
    id: 1,
    title: "Network Infrastructure Maintenance",
    description: "Perform routine maintenance and checks on network infrastructure equipment",
    category: "maintenance",
    priority: "high",
    status: "pending",
    assignedBy: "Technical Manager - Rajesh Kumar",
    assignedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    estimatedHours: 4,
    completionPercentage: 0,
    type: "daily"
  },
  {
    id: 2,
    title: "Customer Issue Resolution - Complex Case",
    description: "Escalate and resolve complex network connectivity issue reported by enterprise client",
    category: "support",
    priority: "urgent",
    status: "in_progress",
    assignedBy: "Technical Manager - Priya Sharma",
    assignedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    estimatedHours: 6,
    completionPercentage: 40,
    type: "daily"
  },
  {
    id: 3,
    title: "Weekly Network Performance Report",
    description: "Prepare and submit comprehensive weekly network performance analysis report",
    category: "reporting",
    priority: "medium",
    status: "completed",
    assignedBy: "Technical Manager - Amit Patel",
    assignedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    estimatedHours: 3,
    completionPercentage: 100,
    type: "weekly"
  },
  {
    id: 4,
    title: "New Product Training Completion",
    description: "Complete training on new network equipment and service protocols",
    category: "training",
    priority: "medium",
    status: "in_progress",
    assignedBy: "Technical Manager - Suresh Reddy",
    assignedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    estimatedHours: 8,
    completionPercentage: 60,
    type: "additional"
  },
  {
    id: 5,
    title: "Site Visit - Downtown Office",
    description: "Travel to downtown office for on-site technical support and equipment installation",
    category: "travel",
    priority: "high",
    status: "pending",
    assignedBy: "Technical Manager - Rajesh Kumar",
    assignedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    estimatedHours: 5,
    completionPercentage: 0,
    type: "travel"
  }
];

// Generate sample report data
const generateReportData = () => {
  const reportTypes = ["Daily Task", "Customer Visit", "Partner Visit", "Other Task"];
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  
  return months.map(month => ({
    month,
    dailyTasks: Math.floor(Math.random() * 50) + 20,
    customerVisits: Math.floor(Math.random() * 30) + 15,
    partnerVisits: Math.floor(Math.random() * 25) + 10,
    otherTasks: Math.floor(Math.random() * 40) + 10,
    completionRate: Math.floor(Math.random() * 30) + 70,
  }));
};

// Generate performance data
const generatePerformanceData = () => {
  return demoCSEs.map(cse => ({
    name: cse.name.split(' ')[0],
    reports: Math.floor(Math.random() * 50) + 20,
    tasks: Math.floor(Math.random() * 100) + 50,
    efficiency: Math.floor(Math.random() * 20) + 80,
    visits: Math.floor(Math.random() * 30) + 10,
    rating: (Math.random() * 2 + 3).toFixed(1),
  }));
};

// Generate zone-wise data
const generateZoneData = () => {
  const zones = [...new Set(demoCSEs.map(cse => cse.zone))];
  return zones.map(zone => ({
    zone,
    cseCount: demoCSEs.filter(cse => cse.zone === zone).length,
    activities: Math.floor(Math.random() * 100) + 50,
    completion: Math.floor(Math.random() * 30) + 65,
    performance: Math.floor(Math.random() * 25) + 75,
  }));
};

export default function CSEDashboard() {
  const [timeRange, setTimeRange] = useState("monthly");
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    reports: [],
    performance: [],
    zoneData: [],
    activityStats: {},
    reportStats: {},
  });

  useEffect(() => {
    // Simulate data loading
    const loadDashboardData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setDashboardData({
          reports: generateReportData(),
          performance: generatePerformanceData(),
          zoneData: generateZoneData(),
          activityStats: calculateActivityStats(),
          reportStats: calculateReportStats(),
        });
      } catch (error) {
        console.error("Error loading dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [timeRange]);

  const calculateActivityStats = () => {
    const totalActivities = mockActivities.length;
    const completed = mockActivities.filter(a => a.status === "completed").length;
    const inProgress = mockActivities.filter(a => a.status === "in_progress").length;
    const pending = mockActivities.filter(a => a.status === "pending").length;
    const urgent = mockActivities.filter(a => a.priority === "urgent").length;
    
    return {
      total: totalActivities,
      completed,
      inProgress,
      pending,
      urgent,
      completionRate: Math.round((completed / totalActivities) * 100),
      avgCompletionTime: "2.3 days",
    };
  };

  const calculateReportStats = () => {
    const totalReports = dashboardData.reports.reduce((sum, month) => 
      sum + month.dailyTasks + month.customerVisits + month.partnerVisits + month.otherTasks, 0
    );
    
    return {
      total: totalReports,
      monthlyAvg: Math.round(totalReports / dashboardData.reports.length),
      completionRate: Math.round(dashboardData.reports.reduce((sum, month) => sum + month.completionRate, 0) / dashboardData.reports.length),
      topPerformer: dashboardData.performance.reduce((max, cse) => 
        cse.efficiency > max.efficiency ? cse : max, dashboardData.performance[0]
      )?.name || "N/A",
    };
  };

  const activityStats = calculateActivityStats();
  const reportStats = calculateReportStats();

  // Chart colors matching the design
  const CHART_COLORS = {
    primary: "#dc2626",
    secondary: "#ef4444",
    accent: "#f87171",
    background: "#fef2f2",
    grid: "#e5e7eb",
    tooltip: "#1f2937",
  };

  const priorityData = [
    { name: "Urgent", value: mockActivities.filter(a => a.priority === "urgent").length, color: "#dc2626" },
    { name: "High", value: mockActivities.filter(a => a.priority === "high").length, color: "#ea580c" },
    { name: "Medium", value: mockActivities.filter(a => a.priority === "medium").length, color: "#d97706" },
    { name: "Low", value: mockActivities.filter(a => a.priority === "low").length, color: "#16a34a" },
  ];

  const statusData = [
    { name: "Completed", value: activityStats.completed, color: "#16a34a" },
    { name: "In Progress", value: activityStats.inProgress, color: "#d97706" },
    { name: "Pending", value: activityStats.pending, color: "#dc2626" },
  ];

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
      >
        <div className="max-w-10xl mx-auto">
          <Header />
          <div className="flex flex-col justify-center items-center py-16 space-y-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="rounded-full h-12 w-12 border-b-2 border-red-600"
            />
            <p className="text-gray-600 text-sm">Loading dashboard...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
    >
      <div className="max-w-10xl mx-auto">
        <Header />
        
        {/* Time Range Selector */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-end mb-6"
        >
          <div className="bg-white rounded-xl p-1 shadow-sm border border-gray-200">
            {["weekly", "monthly", "quarterly"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  timeRange === range
                    ? "bg-red-600 text-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <MetricCard
            icon="📊"
            value={activityStats.total}
            label="Total Activities"
            change="+12%"
            trend="up"
          />
          <MetricCard
            icon="✅"
            value={`${activityStats.completionRate}%`}
            label="Completion Rate"
            change="+5%"
            trend="up"
          />
          <MetricCard
            icon="🚨"
            value={activityStats.urgent}
            label="Urgent Tasks"
            change="+2"
            trend="down"
          />
          <MetricCard
            icon="⏱️"
            value={activityStats.avgCompletionTime}
            label="Avg Completion Time"
            change="-0.5 days"
            trend="up"
          />
        </motion.div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          {/* Reports Overview Chart */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="xl:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Reports Overview</h3>
              <span className="text-sm text-gray-500">{timeRange} view</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dashboardData.reports}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: `1px solid ${CHART_COLORS.grid}`,
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar dataKey="dailyTasks" name="Daily Tasks" fill={CHART_COLORS.primary} />
                <Bar dataKey="customerVisits" name="Customer Visits" fill={CHART_COLORS.secondary} />
                <Bar dataKey="partnerVisits" name="Partner Visits" fill={CHART_COLORS.accent} />
                <Bar dataKey="otherTasks" name="Other Tasks" fill="#fbbf24" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Performance Distribution */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Task Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* CSE Performance */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">CSE Performance Metrics</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={dashboardData.performance}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis />
                <Radar
                  name="Efficiency"
                  dataKey="efficiency"
                  stroke={CHART_COLORS.primary}
                  fill={CHART_COLORS.primary}
                  fillOpacity={0.6}
                />
                <Radar
                  name="Tasks Completed"
                  dataKey="tasks"
                  stroke={CHART_COLORS.secondary}
                  fill={CHART_COLORS.secondary}
                  fillOpacity={0.6}
                />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Activity Status */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Activity Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Third Row - Zone Performance and Recent Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Zone Performance */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Zone-wise Performance</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={dashboardData.zoneData}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="zone" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completion" name="Completion %" fill={CHART_COLORS.primary} />
                <Bar dataKey="performance" name="Performance %" fill={CHART_COLORS.secondary} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Activities */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Recent Activities</h3>
              <span className="text-sm text-red-600 font-medium">{mockActivities.length} total</span>
            </div>
            <div className="space-y-4 max-h-64 overflow-y-auto">
              {mockActivities.slice(0, 5).map((activity, index) => (
                <ActivityItem key={activity.id} activity={activity} index={index} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Stats Footer */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8"
        >
          <QuickStat icon="👥" value={demoCSEs.length} label="Total CSEs" />
          <QuickStat icon="📝" value={reportStats.total} label="Total Reports" />
          <QuickStat icon="🎯" value={`${reportStats.completionRate}%`} label="Avg Completion" />
          <QuickStat icon="⭐" value={reportStats.topPerformer} label="Top Performer" />
        </motion.div>
      </div>
    </motion.div>
  );
}

// Header Component
function Header() {
  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="mb-8"
    >
      <motion.h1 
        className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        CSE{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 relative">
          Dashboard
          <motion.span 
            className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
        </span>
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-600 text-lg sm:text-xl"
      >
        Comprehensive overview of CSE performance, activities, and reports
      </motion.p>
    </motion.div>
  );
}

// Metric Card Component
function MetricCard({ icon, value, label, change, trend }) {
  const isPositive = trend === "up";
  
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <div className="absolute top-0 right-0 w-16 h-16 bg-red-50 rounded-bl-full" />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl">{icon}</div>
          <div className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? 'text-green-600' : 'text-red-600'
          }`}>
            {isPositive ? '↗' : '↘'} {change}
          </div>
        </div>
        <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
        <div className="text-gray-600 text-sm font-medium">{label}</div>
      </div>
    </motion.div>
  );
}

// Activity Item Component for Recent Activities
function ActivityItem({ activity, index }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'in_progress': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'pending': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'urgent': return '🚨';
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex items-center gap-4 p-3 rounded-xl border border-gray-200 hover:border-red-200 hover:bg-red-50/50 transition-all duration-200 group"
    >
      <div className="flex-shrink-0">
        <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
          {getPriorityIcon(activity.priority)}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 text-sm truncate group-hover:text-red-700 transition-colors">
          {activity.title}
        </h4>
        <p className="text-gray-500 text-xs truncate">{activity.assignedBy}</p>
      </div>
      <div className="flex-shrink-0">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(activity.status)}`}>
          {activity.status.replace('_', ' ')}
        </span>
      </div>
    </motion.div>
  );
}

// Quick Stat Component
function QuickStat({ icon, value, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm text-center"
    >
      <div className="text-2xl mb-2">{icon}</div>
      <div className="text-lg font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-gray-600 text-xs font-medium">{label}</div>
    </motion.div>
  );
}