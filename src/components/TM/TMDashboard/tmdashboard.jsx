import { useState, useEffect } from "react";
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

// Dummy data for Technical Manager
const dummyTMData = {
  fallbackValues: {
    technicalManager: {
      name: "Rajesh Kumar",
      zone: "South Zone",
      region: "Southern Region",
      email: "rajesh.kumar@company.com",
      phone: "+91-9876543210",
      employeeId: "TM00234",
      specialization: "Network Infrastructure"
    },
    teamMembers: [
      {
        id: "CSE001",
        name: "Arun Sharma",
        role: "CSE",
        district: "Bangalore Urban",
        state: "Karnataka",
        specialization: "Technical Support",
        status: "active",
        email: "arun.sharma@company.com",
        performance: 88,
        metrics: {
          issues_resolved_target: 50,
          issues_resolved_achieved: 45,
          response_time_target: 2,
          response_time_achieved: 1.8,
          customer_satisfaction_target: 95,
          customer_satisfaction_achieved: 92,
          tasks_completed_target: 40,
          tasks_completed_achieved: 38,
        }
      },
      {
        id: "CSE002",
        name: "Priya Patel",
        role: "CSE",
        district: "Bangalore Rural",
        state: "Karnataka",
        specialization: "Network Monitoring",
        status: "active",
        email: "priya.patel@company.com",
        performance: 92,
        metrics: {
          issues_resolved_target: 45,
          issues_resolved_achieved: 43,
          response_time_target: 2,
          response_time_achieved: 1.5,
          customer_satisfaction_target: 95,
          customer_satisfaction_achieved: 94,
          tasks_completed_target: 35,
          tasks_completed_achieved: 34,
        }
      },
      {
        id: "ASM001",
        name: "Suresh Reddy",
        role: "ASM",
        district: "Chennai",
        state: "Tamil Nadu",
        specialization: "Field Operations",
        status: "active",
        email: "suresh.reddy@company.com",
        performance: 85,
        metrics: {
          issues_resolved_target: 40,
          issues_resolved_achieved: 35,
          response_time_target: 4,
          response_time_achieved: 3.5,
          customer_satisfaction_target: 90,
          customer_satisfaction_achieved: 88,
          tasks_completed_target: 30,
          tasks_completed_achieved: 28,
        }
      },
      {
        id: "CSE003",
        name: "Anita Desai",
        role: "CSE",
        district: "Hyderabad",
        state: "Telangana",
        specialization: "System Maintenance",
        status: "active",
        email: "anita.desai@company.com",
        performance: 79,
        metrics: {
          issues_resolved_target: 40,
          issues_resolved_achieved: 32,
          response_time_target: 2,
          response_time_achieved: 2.2,
          customer_satisfaction_target: 95,
          customer_satisfaction_achieved: 89,
          tasks_completed_target: 35,
          tasks_completed_achieved: 30,
        }
      }
    ],
    tmPerformance: {
      overall: 86,
      issues_resolved_target: 175,
      issues_resolved_achieved: 155,
      response_time_target: 2.5,
      response_time_achieved: 2.0,
      customer_satisfaction_target: 95,
      customer_satisfaction_achieved: 91,
      tasks_completed_target: 140,
      tasks_completed_achieved: 130,
    },
    activities: {
      technicalReviews: 15,
      teamTrainings: 8,
      systemAudits: 12,
      incidentManagement: 20,
    },
    technicalMetrics: {
      totalSystems: 150,
      activeSystems: 142,
      uptimePercentage: 99.2,
      incidentResolved: 45,
      avgResolutionTime: 2.1,
    }
  },
};

// Custom color palette for TM Dashboard
const TM_COLORS = {
  primary: "#DC2626",
  secondary: "#B91C1C",
  accent: "#EA580C",
  success: "#16A34A",
  warning: "#D97706",
  info: "#2563EB",
  purple: "#7C3AED",
  gradient: {
    primary: "from-red-500 to-red-600",
    dark: "from-white to-gray-100",
    success: "from-green-500 to-green-600",
    info: "from-red-500 to-red-600",
    purple: "from-purple-500 to-purple-600",
    light: "from-white to-gray-50",
  },
};

const tmChartColors = [
  "#DC2626",
  "#EA580C",
  "#16A34A",
  "#2563EB",
  "#7C3AED",
  "#0891B2",
];

// Enhanced Neomorphic Card Component
const NeoCard = ({ children, className = "", hover = true, ...props }) => (
  <motion.div
    className={`
      bg-white rounded-3xl border border-gray-100 
      shadow-neo-light hover:shadow-neo-medium
      transition-all duration-300 backdrop-blur-sm
      ${hover ? 'hover:-translate-y-1' : ''}
      ${className}
    `}
    whileHover={hover ? { y: -4 } : {}}
    {...props}
  >
    {children}
  </motion.div>
);

// Enhanced Dropdown Component
const EnhancedDropdown = ({ value, onChange, options, className = "" }) => (
  <div className={`relative ${className}`}>
    <select
      value={value}
      onChange={onChange}
      className="
        w-full bg-white border-2 border-gray-200 
        rounded-2xl px-4 py-3 pr-10
        text-gray-700 font-medium
        focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20
        transition-all duration-300
        appearance-none cursor-pointer
        shadow-neo-light hover:shadow-neo-medium
      "
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
);

// Enhanced Date Input Component
const EnhancedDateInput = ({ value, onChange, className = "" }) => (
  <div className={`relative ${className}`}>
    <input
      type="date"
      value={value}
      onChange={onChange}
      className="
        w-full bg-white border-2 border-gray-200 
        rounded-2xl px-4 py-3
        text-gray-700 font-medium
        focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20
        transition-all duration-300
        shadow-neo-light hover:shadow-neo-medium
        [&::-webkit-calendar-picker-indicator]:bg-red-500 
        [&::-webkit-calendar-picker-indicator]:rounded-lg
        [&::-webkit-calendar-picker-indicator]:p-1
        [&::-webkit-calendar-picker-indicator]:cursor-pointer
      "
    />
  </div>
);

export default function TechnicalManagerDashboard({
  technicalManager = null,
  teamMembers = null,
  tmPerformance = null,
  activities = null,
  technicalMetrics = null,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboardData, setDashboardData] = useState({});
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [selectedZone, setSelectedZone] = useState("all");
  const [loading, setLoading] = useState(true);

  // Calculate dashboard metrics
  const calculateDashboardData = (technicalManager, teamMembers, tmPerformance, activities, technicalMetrics) => {
    const performanceMetrics = {
      overallPerformance: tmPerformance?.overall || 0,
      totalTargets: 0,
      totalAchieved: 0,
      completionRate: tmPerformance?.overall || 0,
    };

    if (tmPerformance) {
      Object.keys(tmPerformance).forEach((key) => {
        if (key.endsWith("_target")) performanceMetrics.totalTargets += Number(tmPerformance[key]) || 0;
        if (key.endsWith("_achieved")) performanceMetrics.totalAchieved += Number(tmPerformance[key]) || 0;
      });

      if (performanceMetrics.totalTargets > 0) {
        performanceMetrics.completionRate = Math.round(
          (performanceMetrics.totalAchieved / performanceMetrics.totalTargets) * 100
        );
      }
    }

    const teamMetrics = {
      totalMembers: teamMembers?.length || 0,
      activeMembers: teamMembers?.filter(member => member.status === "active").length || 0,
      averagePerformance: 0,
      topPerformer: null,
      performanceDistribution: {
        excellent: 0,
        good: 0,
        average: 0,
        poor: 0,
      }
    };

    if (teamMembers && teamMembers.length > 0) {
      const totalPerformance = teamMembers.reduce((sum, member) => sum + (member.performance || 0), 0);
      teamMetrics.averagePerformance = Math.round(totalPerformance / teamMembers.length);
      
      teamMetrics.topPerformer = teamMembers.reduce((top, member) => 
        (member.performance || 0) > (top?.performance || 0) ? member : top, teamMembers[0]
      );

      // Categorize performance
      teamMembers.forEach(member => {
        const perf = member.performance || 0;
        if (perf >= 90) teamMetrics.performanceDistribution.excellent++;
        else if (perf >= 80) teamMetrics.performanceDistribution.good++;
        else if (perf >= 70) teamMetrics.performanceDistribution.average++;
        else teamMetrics.performanceDistribution.poor++;
      });
    }

    const activityMetrics = {
      technicalReviews: activities?.technicalReviews || 0,
      teamTrainings: activities?.teamTrainings || 0,
      systemAudits: activities?.systemAudits || 0,
      incidentManagement: activities?.incidentManagement || 0,
      totalActivities: 0,
    };

    activityMetrics.totalActivities = 
      activityMetrics.technicalReviews + 
      activityMetrics.teamTrainings + 
      activityMetrics.systemAudits + 
      activityMetrics.incidentManagement;

    const technicalMetricsData = {
      totalSystems: technicalMetrics?.totalSystems || 0,
      activeSystems: technicalMetrics?.activeSystems || 0,
      uptimePercentage: technicalMetrics?.uptimePercentage || 0,
      incidentResolved: technicalMetrics?.incidentResolved || 0,
      avgResolutionTime: technicalMetrics?.avgResolutionTime || 0,
      systemUptime: technicalMetrics?.uptimePercentage || 0,
    };

    return {
      performance: performanceMetrics,
      team: teamMetrics,
      activities: activityMetrics,
      technical: technicalMetricsData,
      rawData: { technicalManager, teamMembers, tmPerformance, activities, technicalMetrics },
    };
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);

      const hasPropsData = 
        (technicalManager && Object.keys(technicalManager).length > 0) ||
        (teamMembers && teamMembers.length > 0) ||
        (tmPerformance && Object.keys(tmPerformance).length > 0) ||
        (activities && Object.keys(activities).length > 0) ||
        (technicalMetrics && Object.keys(technicalMetrics).length > 0);

      const dataToUse = hasPropsData 
        ? { technicalManager, teamMembers, tmPerformance, activities, technicalMetrics }
        : dummyTMData.fallbackValues;

      const calculatedData = calculateDashboardData(
        dataToUse.technicalManager,
        dataToUse.teamMembers,
        dataToUse.tmPerformance,
        dataToUse.activities,
        dataToUse.technicalMetrics
      );

      setDashboardData(calculatedData);
      setTimeout(() => setLoading(false), 800);
    };

    fetchDashboardData();
  }, [technicalManager, teamMembers, tmPerformance, activities, technicalMetrics, dateRange]);

  const exportReport = (format) => {
    if (format === "json") {
      const reportContent = JSON.stringify(dashboardData, null, 2);
      const blob = new Blob([reportContent], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `tm_dashboard_${new Date().toISOString().split("T")[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } else {
      alert("PDF export requires backend API integration");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white p-6 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-red-200 border-t-red-500 rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600 text-lg">Loading Technical Manager Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-4 md:p-6 mt-5">
      <style jsx>{`
        .shadow-neo-light {
          box-shadow: 
            8px 8px 16px #d1d9e6,
            -8px -8px 16px #ffffff;
        }
        .shadow-neo-medium {
          box-shadow: 
            12px 12px 24px #d1d9e6,
            -12px -12px 24px #ffffff;
        }
        .shadow-neo-dark {
          box-shadow: 
            4px 4px 8px #d1d9e6,
            -4px -4px 8px #ffffff;
        }
        .g2-curve {
          border-radius: 28% 72% 70% 30% / 30% 30% 70% 70%;
        }
        .g2-curve-soft {
          border-radius: 40% 60% 60% 40% / 60% 30% 70% 40%;
        }
      `}</style>
      
      <div className="max-w-10xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Technical Manager{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
              Dashboard
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg">
            Technical team performance and system monitoring
          </p>
        </div>

        {/* Enhanced Controls Bar */}
        <NeoCard className="p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <EnhancedDateInput
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  className="flex-1 min-w-[180px]"
                />
                <EnhancedDateInput
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  className="flex-1 min-w-[180px]"
                />
                <EnhancedDropdown
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  options={[
                    { value: "all", label: "All Zones" },
                    { value: "south", label: "South Zone" },
                    { value: "north", label: "North Zone" },
                    { value: "east", label: "East Zone" },
                    { value: "west", label: "West Zone" },
                  ]}
                  className="flex-1 min-w-[180px]"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport("json")}
                className="
                  bg-gradient-to-r from-red-500 to-red-600 text-white 
                  px-6 py-3 rounded-2xl font-medium 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300
                "
              >
                Export JSON
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport("pdf")}
                className="
                  bg-gradient-to-r from-gray-600 to-gray-700 text-white 
                  px-6 py-3 rounded-2xl font-medium 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300
                "
              >
                Export PDF
              </motion.button>
            </div>
          </div>
        </NeoCard>

        {/* Enhanced Tab Navigation */}
        <NeoCard className="overflow-hidden">
          <div className="flex flex-wrap bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            {[
              { key: "overview", label: "Overview", icon: "📊" },
              { key: "team", label: "Team Performance", icon: "👥" },
              { key: "technical", label: "Technical Analytics", icon: "🔧" },
              { key: "activities", label: "Activities", icon: "📋" },
              { key: "metrics", label: "System Metrics", icon: "📈" },
            ].map((tab) => (
              <button
                key={tab.key}
                className={`
                  flex-1 min-w-[120px] px-4 py-4 font-medium text-sm 
                  transition-all duration-300 relative
                  ${activeTab === tab.key
                    ? "text-gray-900 bg-white shadow-neo-dark"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                  }
                `}
                onClick={() => setActiveTab(tab.key)}
              >
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600"
                  />
                )}
                <span className="flex items-center justify-center gap-2">
                  <motion.span 
                    initial={{ scale: 0.8 }} 
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {tab.icon}
                  </motion.span>
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <TMOverviewReport key="overview" dashboardData={dashboardData} />
              )}
              {activeTab === "team" && (
                <TeamPerformanceReport key="team" dashboardData={dashboardData} />
              )}
              {activeTab === "technical" && (
                <TechnicalAnalyticsReport key="technical" dashboardData={dashboardData} />
              )}
              {activeTab === "activities" && (
                <TMActivityReport key="activities" dashboardData={dashboardData} />
              )}
              {activeTab === "metrics" && (
                <TMSystemMetricsReport key="metrics" dashboardData={dashboardData} />
              )}
            </AnimatePresence>
          </div>
        </NeoCard>
      </div>
    </div>
  );
}

// Enhanced KPI Card Component
const EnhancedKPICard = ({ title, value, change, gradient, icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -8, scale: 1.02 }}
    className={`
      relative bg-gradient-to-br ${gradient} 
      rounded-3xl p-6 text-white 
      shadow-2xl overflow-hidden w-full
      group cursor-pointer
    `}
  >
    {/* G2 Curve Background Elements */}
    <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 g2-curve group-hover:scale-110 transition-transform duration-500" />
    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 g2-curve-soft group-hover:scale-125 transition-transform duration-700" />
    
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.3 }}
          className="text-xs bg-white/30 px-3 py-1.5 rounded-2xl backdrop-blur-sm"
        >
          {change}
        </motion.span>
      </div>
      <p className="text-white/90 text-sm mb-2 font-medium">{title}</p>
      <p className="text-4xl font-bold group-hover:scale-105 transition-transform duration-300">{value}</p>
    </div>
  </motion.div>
);

// TM Overview Report Component
function TMOverviewReport({ dashboardData }) {
  const { performance = {}, team = {}, activities = {}, technical = {} } = dashboardData;

  const kpiCards = [
    {
      title: "Team Performance",
      value: `${performance.overallPerformance || 0}%`,
      change: "+6%",
      gradient: TM_COLORS.gradient.primary,
      icon: "📈",
    },
    {
      title: "Active Team Members",
      value: team.activeMembers || 0,
      change: `of ${team.totalMembers || 0}`,
      gradient: TM_COLORS.gradient.info,
      icon: "👥",
    },
    {
      title: "System Uptime",
      value: `${technical.uptimePercentage || 0}%`,
      change: "99.2% target",
      gradient: TM_COLORS.gradient.success,
      icon: "🖥️",
    },
    {
      title: "Incidents Resolved",
      value: technical.incidentResolved || 0,
      change: `Avg: ${technical.avgResolutionTime || 0}h`,
      gradient: TM_COLORS.gradient.purple,
      icon: "✅",
    },
  ];

  const performanceData = [
    { name: "Team", value: performance.overallPerformance || 0 },
    { name: "Systems", value: technical.systemUptime || 0 },
    { name: "Response", value: 95 - (technical.avgResolutionTime || 0) * 10 },
  ];

  const activityDistribution = [
    { name: "Tech Reviews", value: activities.technicalReviews || 0 },
    { name: "Trainings", value: activities.teamTrainings || 0 },
    { name: "System Audits", value: activities.systemAudits || 0 },
    { name: "Incidents", value: activities.incidentManagement || 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, i) => (
          <EnhancedKPICard key={i} {...card} delay={i * 0.1} />
        ))}
      </div>

      {/* Enhanced Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Performance Overview
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar
                dataKey="value"
                fill="url(#tmColorGradient)"
                radius={[12, 12, 0, 0]}
              />
              <defs>
                <linearGradient id="tmColorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>

        {/* Activity Distribution */}
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Activity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={activityDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {activityDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={tmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </NeoCard>
      </div>

      {/* Enhanced System Performance Trend */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">System Performance Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart
            data={[
              { month: "Jan", uptime: 98.5, incidents: 35 },
              { month: "Feb", uptime: 99.0, incidents: 28 },
              { month: "Mar", uptime: 98.8, incidents: 32 },
              { month: "Apr", uptime: 99.2, incidents: 25 },
              { month: "May", uptime: 99.5, incidents: 22 },
              { month: "Jun", uptime: technical.uptimePercentage || 0, incidents: technical.incidentResolved || 0 },
            ]}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="uptime"
              stroke="#DC2626"
              fill="url(#tmUptimeGradient)"
              name="Uptime %"
            />
            <Area
              type="monotone"
              dataKey="incidents"
              stroke="#2563EB"
              fill="url(#tmIncidentGradient)"
              name="Incidents"
            />
            <Legend />
            <defs>
              <linearGradient id="tmUptimeGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#DC2626" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="tmIncidentGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#2563EB" stopOpacity={0.1} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </NeoCard>
    </motion.div>
  );
}

// Team Performance Report Component
function TeamPerformanceReport({ dashboardData }) {
  const { team = {}, rawData = {} } = dashboardData;
  const teamMembers = rawData.teamMembers || [];

  const performanceDistribution = [
    { name: "Excellent (90-100%)", value: team.performanceDistribution?.excellent || 0 },
    { name: "Good (80-89%)", value: team.performanceDistribution?.good || 0 },
    { name: "Average (70-79%)", value: team.performanceDistribution?.average || 0 },
    { name: "Poor (<70%)", value: team.performanceDistribution?.poor || 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total Team Members",
            value: team.totalMembers || 0,
            color: "from-red-500 to-red-600",
          },
          {
            label: "Average Performance",
            value: `${team.averagePerformance || 0}%`,
            color: "from-red-500 to-red-600",
          },
          {
            label: "Top Performer",
            value: team.topPerformer?.name?.split(" ")[0] || "N/A",
            color: "from-red-500 to-red-600",
          },
        ].map((item, i) => (
          <EnhancedKPICard
            key={i}
            title={item.label}
            value={item.value}
            change={item.label === "Top Performer" && team.topPerformer ? `${team.topPerformer.performance}%` : "View Details"}
            gradient={item.color}
            icon={["👥", "📊", "🏆"][i]}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Team Performance Table */}
      {teamMembers.length > 0 && (
        <NeoCard className="overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Team Performance Details
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-600 font-medium">Member Name</th>
                  <th className="text-left px-6 py-4 text-gray-600 font-medium">Role & District</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Performance</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Issues Resolved</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Response Time</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Satisfaction</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.map((member, i) => {
                  const metrics = member.metrics || {};
                  return (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors duration-300"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{member.name}</td>
                      <td className="px-6 py-4 text-gray-600">
                        <div>
                          <div className="font-medium">{member.role}</div>
                          <div className="text-sm text-gray-500">{member.district}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-20 bg-gray-200 rounded-full h-2 overflow-hidden shadow-inner">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${member.performance || 0}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-2 ${
                                (member.performance || 0) >= 90
                                  ? "bg-red-500"
                                  : (member.performance || 0) >= 80
                                  ? "bg-red-500"
                                  : (member.performance || 0) >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              } rounded-full`}
                            />
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              (member.performance || 0) >= 90
                                ? "text-red-600"
                                : (member.performance || 0) >= 80
                                ? "text-red-600"
                                : (member.performance || 0) >= 70
                                ? "text-yellow-600"
                                : "text-red-600"
                            }`}
                          >
                            {member.performance || 0}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metrics.issues_resolved_achieved || 0}/{metrics.issues_resolved_target || 0}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metrics.response_time_achieved || 0}h/{metrics.response_time_target || 0}h
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metrics.customer_satisfaction_achieved || 0}%
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </NeoCard>
      )}

      {/* Enhanced Performance Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Performance Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={performanceDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {performanceDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={tmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </NeoCard>

        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Performance Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={[
                { month: "Jan", performance: 82 },
                { month: "Feb", performance: 85 },
                { month: "Mar", performance: 83 },
                { month: "Apr", performance: 88 },
                { month: "May", performance: 86 },
                { month: "Jun", performance: team.averagePerformance || 0 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Line
                type="monotone"
                dataKey="performance"
                stroke="#DC2626"
                strokeWidth={3}
                dot={{ fill: "#DC2626", strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, fill: "#DC2626" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </NeoCard>
      </div>
    </motion.div>
  );
}

// Technical Analytics Report Component
function TechnicalAnalyticsReport({ dashboardData }) {
  const { technical = {}, rawData = {} } = dashboardData;
  const teamMembers = rawData.teamMembers || [];

  const systemData = teamMembers.reduce((acc, member) => {
    if (member.district) {
      acc.push({
        name: member.district,
        performance: member.performance || 0,
        systems: Math.floor(Math.random() * 20) + 10, // Mock data
        member: member.name,
      });
    }
    return acc;
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Enhanced Technical Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Total Systems",
            value: technical.totalSystems || 0,
            color: "from-red-500 to-red-600",
            icon: "🖥️"
          },
          {
            label: "Active Systems",
            value: technical.activeSystems || 0,
            color: "from-red-500 to-red-600",
            icon: "✅"
          },
          {
            label: "Uptime Percentage",
            value: `${technical.uptimePercentage || 0}%`,
            color: "from-red-500 to-red-600",
            icon: "📈"
          },
          {
            label: "Avg Resolution Time",
            value: `${technical.avgResolutionTime || 0}h`,
            color: "from-red-500 to-red-600",
            icon: "⏱️"
          },
        ].map((stat, i) => (
          <EnhancedKPICard
            key={i}
            title={stat.label}
            value={stat.value}
            change="View Details"
            gradient={stat.color}
            icon={stat.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced District Performance */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          District Technical Performance
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={systemData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis yAxisId="left" stroke="#6B7280" />
            <YAxis yAxisId="right" orientation="right" stroke="#6B7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Legend />
            <Bar
              yAxisId="left"
              dataKey="performance"
              fill="#DC2626"
              name="Performance %"
              radius={[12, 12, 0, 0]}
            />
            <Bar
              yAxisId="right"
              dataKey="systems"
              fill="#7C3AED"
              name="Systems Managed"
              radius={[12, 12, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </NeoCard>

      {/* Enhanced System Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            System Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: "Active", value: technical.activeSystems || 0 },
                  { name: "Inactive", value: (technical.totalSystems || 0) - (technical.activeSystems || 0) },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                <Cell fill="#16A34A" />
                <Cell fill="#6B7280" />
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </NeoCard>

        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Incident Resolution Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={[
                { week: "Week 1", incidents: 12, resolved: 10 },
                { week: "Week 2", incidents: 8, resolved: 8 },
                { week: "Week 3", incidents: 15, resolved: 14 },
                { week: "Week 4", incidents: 10, resolved: 9 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="week" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar dataKey="incidents" fill="#DC2626" radius={[12, 12, 0, 0]} name="Reported" />
              <Bar dataKey="resolved" fill="#16A34A" radius={[12, 12, 0, 0]} name="Resolved" />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>
      </div>
    </motion.div>
  );
}

// TM Activity Report Component
function TMActivityReport({ dashboardData }) {
  const { activities = {} } = dashboardData;

  const activityCards = [
    {
      label: "Technical Reviews",
      count: activities.technicalReviews || 0,
      icon: "🔍",
      color: "from-red-500 to-red-600",
    },
    {
      label: "Team Trainings",
      count: activities.teamTrainings || 0,
      icon: "👨‍🏫",
      color: "from-red-500 to-red-600",
    },
    {
      label: "System Audits",
      count: activities.systemAudits || 0,
      icon: "📊",
      color: "from-red-500 to-red-600",
    },
    {
      label: "Incident Management",
      count: activities.incidentManagement || 0,
      icon: "🚨",
      color: "from-red-500 to-red-600",
    },
  ];

  const activityTrend = [
    { week: "Week 1", reviews: 3, trainings: 2, audits: 4, incidents: 5 },
    { week: "Week 2", reviews: 4, trainings: 1, audits: 3, incidents: 3 },
    { week: "Week 3", reviews: 2, trainings: 3, audits: 5, incidents: 7 },
    { week: "Week 4", reviews: 5, trainings: 2, audits: 4, incidents: 4 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Enhanced Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activityCards.map((card, i) => (
          <EnhancedKPICard
            key={i}
            title={card.label}
            value={card.count}
            change="This Month"
            gradient={card.color}
            icon={card.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Activity Trend */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          Weekly Activity Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={activityTrend}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="week" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="reviews"
              stroke="#DC2626"
              strokeWidth={3}
              dot={{ fill: "#DC2626", r: 6 }}
              name="Tech Reviews"
            />
            <Line
              type="monotone"
              dataKey="trainings"
              stroke="#16A34A"
              strokeWidth={3}
              dot={{ fill: "#16A34A", r: 6 }}
              name="Team Trainings"
            />
            <Line
              type="monotone"
              dataKey="audits"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{ fill: "#2563EB", r: 6 }}
              name="System Audits"
            />
            <Line
              type="monotone"
              dataKey="incidents"
              stroke="#7C3AED"
              strokeWidth={3}
              dot={{ fill: "#7C3AED", r: 6 }}
              name="Incidents"
            />
          </LineChart>
        </ResponsiveContainer>
      </NeoCard>

      {/* Enhanced Activity Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Activity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={activityCards.map(card => ({
                  name: card.label,
                  value: card.count,
                }))}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                {activityCards.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={tmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </NeoCard>

        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Activity Completion Rate
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={activityCards.map(card => ({
                name: card.label.split(' ')[0],
                completion: Math.min(100, (card.count / 25) * 100), // Mock completion rate
              }))}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value) => [`${value}%`, 'Completion Rate']}
              />
              <Bar dataKey="completion" fill="#16A34A" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>
      </div>
    </motion.div>
  );
}

// TM System Metrics Report Component
function TMSystemMetricsReport({ dashboardData }) {
  const { performance = {}, rawData = {} } = dashboardData;
  const tmPerformance = rawData.tmPerformance || {};

  const detailedMetrics = Object.keys(tmPerformance).reduce((acc, key) => {
    if (key.endsWith("_target") || key.endsWith("_achieved")) {
      const baseKey = key.replace(/(_target|_achieved)/, "");
      const type = key.endsWith("_target") ? "target" : "achieved";

      if (!acc[baseKey]) {
        acc[baseKey] = {
          name: baseKey.charAt(0).toUpperCase() + baseKey.slice(1).replace(/_/g, " "),
          target: 0,
          achieved: 0,
        };
      }
      acc[baseKey][type] = tmPerformance[key] || 0;
    }
    return acc;
  }, {});

  const metricsArray = Object.values(detailedMetrics);

  const targetProgress = metricsArray.map(metric => ({
    name: metric.name,
    progress: metric.target > 0 ? Math.round((metric.achieved / metric.target) * 100) : 0,
    target: metric.target,
    achieved: metric.achieved,
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total Technical Targets",
            value: performance.totalTargets || 0,
            color: "from-red-500 to-red-600",
            icon: "🎯"
          },
          {
            label: "Total Achieved",
            value: performance.totalAchieved || 0,
            color: "from-red-500 to-red-600",
            icon: "✅"
          },
          {
            label: "Overall Completion",
            value: `${performance.completionRate || 0}%`,
            color: "from-red-500 to-red-600",
            icon: "📊"
          },
        ].map((item, i) => (
          <EnhancedKPICard
            key={i}
            title={item.label}
            value={item.value}
            change="View Details"
            gradient={item.color}
            icon={item.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Target Progress */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">
          Technical Target Progress Overview
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={targetProgress}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value, name) => [name === 'progress' ? `${value}%` : value, name === 'progress' ? 'Progress' : name]}
            />
            <Bar dataKey="progress" fill="#DC2626" radius={[12, 12, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </NeoCard>

      {/* Enhanced Detailed Metrics Table */}
      {metricsArray.length > 0 && (
        <NeoCard className="overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Detailed Technical Metrics
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-600 font-medium">Metric</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Target</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Achieved</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Progress</th>
                </tr>
              </thead>
              <tbody>
                {metricsArray.map((metric, i) => {
                  const progress = metric.target > 0 ? Math.round((metric.achieved / metric.target) * 100) : 0;
                  return (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors duration-300"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{metric.name}</td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.name.includes('Time') ? `${metric.target}h` : metric.target}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.name.includes('Time') ? `${metric.achieved}h` : metric.achieved}
                        {metric.name.includes('Satisfaction') ? '%' : ''}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden shadow-inner">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-2 rounded-full ${
                                progress >= 90
                                  ? "bg-red-500"
                                  : progress >= 80
                                  ? "bg-red-500"
                                  : progress >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            />
                          </div>
                          <span
                            className={`text-sm font-medium min-w-[40px] ${
                              progress >= 90
                                ? "text-red-600"
                                : progress >= 80
                                ? "text-red-600"
                                : progress >= 70
                                ? "text-yellow-600"
                                : "text-red-600"
                            }`}
                          >
                            {progress}%
                          </span>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </NeoCard>
      )}
    </motion.div>
  );
}