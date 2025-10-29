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

// Dummy data for Zonal Manager
const dummyZMData = {
  fallbackValues: {
    zonalManager: {
      name: "Rajesh Kumar",
      zone: "North Zone",
      region: "Northern Region",
      email: "rajesh.kumar@company.com",
      phone: "+91-9876543210",
      employeeId: "ZM001",
    },
    asmList: [
      {
        id: "ASM001",
        name: "Amit Sharma",
        district: "Delhi Central",
        state: "Delhi",
        office: "Delhi HQ",
        status: "active",
        email: "amit.sharma@company.com",
        performance: 85,
        targets: {
          calls_target: 200,
          calls_achieved: 180,
          visits_target: 80,
          visits_achieved: 75,
          deals_target: 40,
          deals_achieved: 35,
          revenue_target: 2000000,
          revenue_achieved: 1850000,
        }
      },
      {
        id: "ASM002",
        name: "Priya Singh",
        district: "Gurgaon",
        state: "Haryana",
        office: "Gurgaon Office",
        status: "active",
        email: "priya.singh@company.com",
        performance: 92,
        targets: {
          calls_target: 180,
          calls_achieved: 175,
          visits_target: 70,
          visits_achieved: 68,
          deals_target: 35,
          deals_achieved: 33,
          revenue_target: 1800000,
          revenue_achieved: 1750000,
        }
      },
      {
        id: "ASM003",
        name: "Rahul Verma",
        district: "Noida",
        state: "Uttar Pradesh",
        office: "Noida Sector 62",
        status: "active",
        email: "rahul.verma@company.com",
        performance: 78,
        targets: {
          calls_target: 150,
          calls_achieved: 130,
          visits_target: 60,
          visits_achieved: 50,
          deals_target: 30,
          deals_achieved: 25,
          revenue_target: 1500000,
          revenue_achieved: 1250000,
        }
      },
      {
        id: "ASM004",
        name: "Neha Gupta",
        district: "Faridabad",
        state: "Haryana",
        office: "Faridabad Branch",
        status: "active",
        email: "neha.gupta@company.com",
        performance: 88,
        targets: {
          calls_target: 160,
          calls_achieved: 150,
          visits_target: 65,
          visits_achieved: 60,
          deals_target: 32,
          deals_achieved: 30,
          revenue_target: 1600000,
          revenue_achieved: 1550000,
        }
      }
    ],
    zmPerformance: {
      overall: 86,
      calls_target: 690,
      calls_achieved: 635,
      visits_target: 275,
      visits_achieved: 253,
      deals_target: 137,
      deals_achieved: 123,
      revenue_target: 6900000,
      revenue_achieved: 6400000,
    },
    activities: {
      zoneMeetings: 12,
      teamReviews: 8,
      marketVisits: 15,
      trainingSessions: 6,
    },
    zoneMetrics: {
      totalDistricts: 8,
      activeDistricts: 7,
      totalOffices: 15,
      zoneRevenue: 6400000,
      growthRate: 12.5,
    }
  },
};

// Custom color palette for ZM Dashboard
const ZM_COLORS = {
  primary: "#DC2626",
  secondary: "#B91C1C",
  accent: "#EF4444",
  success: "#16A34A",
  warning: "#D97706",
  info: "#2563EB",
  purple: "#7C3AED",
  gradient: {
    primary: "from-red-500 to-rose-600",
    secondary: "from-red-600 to-rose-700",
    success: "from-emerald-500 to-green-600",
    info: "from-blue-500 to-cyan-600",
    warning: "from-amber-500 to-orange-600",
    purple: "from-purple-500 to-violet-600",
  },
};

const zmChartColors = [
  "#DC2626",
  "#EF4444",
  "#F97316",
  "#16A34A",
  "#2563EB",
  "#7C3AED",
];

export default function ZonalManagerDashboard({
  zonalManager = null,
  asmList = null,
  zmPerformance = null,
  activities = null,
  zoneMetrics = null,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [dashboardData, setDashboardData] = useState({});
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(true);

  // Calculate dashboard metrics
  const calculateDashboardData = (zonalManager, asmList, zmPerformance, activities, zoneMetrics) => {
    const performanceMetrics = {
      overallPerformance: zmPerformance?.overall || 0,
      totalTargets: 0,
      totalAchieved: 0,
      completionRate: zmPerformance?.overall || 0,
    };

    if (zmPerformance) {
      Object.keys(zmPerformance).forEach((key) => {
        if (key.endsWith("_target")) performanceMetrics.totalTargets += Number(zmPerformance[key]) || 0;
        if (key.endsWith("_achieved")) performanceMetrics.totalAchieved += Number(zmPerformance[key]) || 0;
      });

      if (performanceMetrics.totalTargets > 0) {
        performanceMetrics.completionRate = Math.round(
          (performanceMetrics.totalAchieved / performanceMetrics.totalTargets) * 100
        );
      }
    }

    const asmMetrics = {
      totalASMs: asmList?.length || 0,
      activeASMs: asmList?.filter(asm => asm.status === "active").length || 0,
      averagePerformance: 0,
      topPerformer: null,
      performanceDistribution: {
        excellent: 0,
        good: 0,
        average: 0,
        poor: 0,
      }
    };

    if (asmList && asmList.length > 0) {
      const totalPerformance = asmList.reduce((sum, asm) => sum + (asm.performance || 0), 0);
      asmMetrics.averagePerformance = Math.round(totalPerformance / asmList.length);
      
      asmMetrics.topPerformer = asmList.reduce((top, asm) => 
        (asm.performance || 0) > (top?.performance || 0) ? asm : top, asmList[0]
      );

      // Categorize performance
      asmList.forEach(asm => {
        const perf = asm.performance || 0;
        if (perf >= 90) asmMetrics.performanceDistribution.excellent++;
        else if (perf >= 80) asmMetrics.performanceDistribution.good++;
        else if (perf >= 70) asmMetrics.performanceDistribution.average++;
        else asmMetrics.performanceDistribution.poor++;
      });
    }

    const activityMetrics = {
      zoneMeetings: activities?.zoneMeetings || 0,
      teamReviews: activities?.teamReviews || 0,
      marketVisits: activities?.marketVisits || 0,
      trainingSessions: activities?.trainingSessions || 0,
      totalActivities: 0,
    };

    activityMetrics.totalActivities = 
      activityMetrics.zoneMeetings + 
      activityMetrics.teamReviews + 
      activityMetrics.marketVisits + 
      activityMetrics.trainingSessions;

    const zoneMetricsData = {
      totalDistricts: zoneMetrics?.totalDistricts || 0,
      activeDistricts: zoneMetrics?.activeDistricts || 0,
      totalOffices: zoneMetrics?.totalOffices || 0,
      zoneRevenue: zoneMetrics?.zoneRevenue || 0,
      growthRate: zoneMetrics?.growthRate || 0,
      districtCoverage: zoneMetrics?.totalDistricts > 0 ? 
        Math.round((zoneMetrics.activeDistricts / zoneMetrics.totalDistricts) * 100) : 0,
    };

    return {
      performance: performanceMetrics,
      asm: asmMetrics,
      activities: activityMetrics,
      zone: zoneMetricsData,
      rawData: { zonalManager, asmList, zmPerformance, activities, zoneMetrics },
    };
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);

      const hasPropsData = 
        (zonalManager && Object.keys(zonalManager).length > 0) ||
        (asmList && asmList.length > 0) ||
        (zmPerformance && Object.keys(zmPerformance).length > 0) ||
        (activities && Object.keys(activities).length > 0) ||
        (zoneMetrics && Object.keys(zoneMetrics).length > 0);

      const dataToUse = hasPropsData 
        ? { zonalManager, asmList, zmPerformance, activities, zoneMetrics }
        : dummyZMData.fallbackValues;

      const calculatedData = calculateDashboardData(
        dataToUse.zonalManager,
        dataToUse.asmList,
        dataToUse.zmPerformance,
        dataToUse.activities,
        dataToUse.zoneMetrics
      );

      setDashboardData(calculatedData);
      setTimeout(() => setLoading(false), 800);
    };

    fetchDashboardData();
  }, [zonalManager, asmList, zmPerformance, activities, zoneMetrics, dateRange]);

  const exportReport = (format) => {
    if (format === "json") {
      const reportContent = JSON.stringify(dashboardData, null, 2);
      const blob = new Blob([reportContent], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zm_dashboard_${new Date().toISOString().split("T")[0]}.json`;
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
          <p className="text-gray-600 text-lg">Loading Zonal Manager Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50/80 p-4 md:p-6 mt-5">
      <div className="max-w-10xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-14 h-14 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-soft"
            >
              <span className="text-white text-xl">📊</span>
            </motion.div>
            <div>
              <motion.h1 
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 tracking-tight"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                Zonal Manager{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 relative">
                  Dashboard
                  <motion.span 
                    className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-rose-500 rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                  />
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600 text-lg"
              >
                Zone performance monitoring and team management
              </motion.p>
            </div>
          </div>
        </div>

        {/* Controls Bar */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white backdrop-blur-xl rounded-2xl border border-gray-200 shadow-soft p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
                <motion.input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  whileFocus={{ scale: 1.02 }}
                  className="bg-white border border-gray-200 text-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 shadow-soft"
                />
              </div>
              <div className="relative">
                <motion.input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  whileFocus={{ scale: 1.02 }}
                  className="bg-white border border-gray-200 text-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 shadow-soft"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 8px 25px rgba(220, 38, 38, 0.15)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport("json")}
                className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-6 py-3 rounded-xl font-semibold shadow-soft hover:shadow-soft-hover transition-all duration-200"
              >
                Export JSON
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => exportReport("pdf")}
                className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-semibold shadow-soft hover:shadow-soft-hover transition-all duration-200"
              >
                Export PDF
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Main Dashboard */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl border border-gray-200 shadow-soft overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="flex flex-wrap bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200">
            {[
              { key: "overview", label: "Overview", icon: "📊", description: "Zone overview" },
              { key: "asm", label: "ASM Performance", icon: "👥", description: "Team analytics" },
              { key: "zone", label: "Zone Analytics", icon: "🗺️", description: "Geographic data" },
              { key: "activities", label: "Activities", icon: "📋", description: "ZM activities" },
              { key: "targets", label: "Targets", icon: "🎯", description: "Performance targets" },
            ].map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ 
                  backgroundColor: "rgba(255, 255, 255, 0.8)",
                  y: -2
                }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 min-w-[120px] px-4 sm:px-6 py-5 font-medium text-sm transition-all duration-200 relative group overflow-hidden ${
                  activeTab === tab.key
                    ? "text-gray-900 bg-white shadow-sm"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                }`}
                onClick={() => setActiveTab(tab.key)}
              >
                {/* Active Tab Indicator */}
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-rose-600 rounded-t-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Background Glow */}
                {activeTab === tab.key && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-r from-red-50/30 to-rose-50/30"
                  />
                )}

                <div className="relative z-10">
                  <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-2">
                      <motion.span
                        animate={activeTab === tab.key ? { scale: 1.2 } : { scale: 1 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="text-lg"
                      >
                        {tab.icon}
                      </motion.span>
                      <span className="font-semibold">{tab.label}</span>
                    </div>
                    <motion.span
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ 
                        opacity: activeTab === tab.key ? 1 : 0,
                        height: activeTab === tab.key ? "auto" : 0
                      }}
                      className="text-xs text-gray-500 text-center"
                    >
                      {tab.description}
                    </motion.span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ZMOverviewReport dashboardData={dashboardData} />
                </motion.div>
              )}
              {activeTab === "asm" && (
                <motion.div
                  key="asm"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ASMPerformanceReport dashboardData={dashboardData} />
                </motion.div>
              )}
              {activeTab === "zone" && (
                <motion.div
                  key="zone"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ZoneAnalyticsReport dashboardData={dashboardData} />
                </motion.div>
              )}
              {activeTab === "activities" && (
                <motion.div
                  key="activities"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ZMActivityReport dashboardData={dashboardData} />
                </motion.div>
              )}
              {activeTab === "targets" && (
                <motion.div
                  key="targets"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ZMTargetsReport dashboardData={dashboardData} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ZM Overview Report Component
function ZMOverviewReport({ dashboardData }) {
  const { performance = {}, asm = {}, activities = {}, zone = {} } = dashboardData;

  const kpiCards = [
    {
      title: "Zone Performance",
      value: `${performance.overallPerformance || 0}%`,
      change: "+8%",
      gradient: ZM_COLORS.gradient.primary,
      icon: "📈",
    },
    {
      title: "Active ASMs",
      value: asm.activeASMs || 0,
      change: `of ${asm.totalASMs || 0}`,
      gradient: ZM_COLORS.gradient.info,
      icon: "👥",
    },
    {
      title: "Zone Revenue",
      value: `₹${((zone.zoneRevenue || 0) / 100000).toFixed(1)}L`,
      change: `+${zone.growthRate || 0}%`,
      gradient: ZM_COLORS.gradient.purple,
      icon: "💰",
    },
    {
      title: "District Coverage",
      value: `${zone.districtCoverage || 0}%`,
      change: `${zone.activeDistricts || 0}/${zone.totalDistricts || 0}`,
      gradient: ZM_COLORS.gradient.success,
      icon: "🗺️",
    },
  ];

  const performanceData = [
    { name: "Zone", value: performance.overallPerformance || 0 },
    { name: "ASM Avg", value: asm.averagePerformance || 0 },
    { name: "Coverage", value: zone.districtCoverage || 0 },
  ];

  const activityDistribution = [
    { name: "Meetings", value: activities.zoneMeetings || 0 },
    { name: "Reviews", value: activities.teamReviews || 0 },
    { name: "Market Visits", value: activities.marketVisits || 0 },
    { name: "Training", value: activities.trainingSessions || 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className={`relative bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-soft hover:shadow-soft-hover transition-all duration-300 overflow-hidden w-full`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16" />
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{card.icon}</span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="text-xs bg-white/30 px-3 py-1 rounded-xl"
                >
                  {card.change}
                </motion.span>
              </div>
              <p className="text-white/90 text-sm mb-2">{card.title}</p>
              <p className="text-3xl font-bold">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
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
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar
                dataKey="value"
                fill="url(#zmColorGradient)"
                radius={[8, 8, 0, 0]}
              />
              <defs>
                <linearGradient id="zmColorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#EF4444" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Activity Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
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
                  <Cell key={`cell-${index}`} fill={zmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Revenue Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Zone Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart
            data={[
              { month: "Jan", revenue: 4500000 },
              { month: "Feb", revenue: 5200000 },
              { month: "Mar", revenue: 4800000 },
              { month: "Apr", revenue: 5500000 },
              { month: "May", revenue: 6000000 },
              { month: "Jun", revenue: zone.zoneRevenue || 0 },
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
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#DC2626"
              fill="url(#zmRevenueGradient)"
            />
            <defs>
              <linearGradient id="zmRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#DC2626" stopOpacity={0.1} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}

// ASM Performance Report Component
function ASMPerformanceReport({ dashboardData }) {
  const { asm = {}, rawData = {} } = dashboardData;
  const asmList = rawData.asmList || [];

  const performanceDistribution = [
    { name: "Excellent (90-100%)", value: asm.performanceDistribution?.excellent || 0 },
    { name: "Good (80-89%)", value: asm.performanceDistribution?.good || 0 },
    { name: "Average (70-79%)", value: asm.performanceDistribution?.average || 0 },
    { name: "Poor (<70%)", value: asm.performanceDistribution?.poor || 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total ASMs",
            value: asm.totalASMs || 0,
            gradient: ZM_COLORS.gradient.primary,
          },
          {
            label: "Average Performance",
            value: `${asm.averagePerformance || 0}%`,
            gradient: ZM_COLORS.gradient.success,
          },
          {
            label: "Top Performer",
            value: asm.topPerformer?.name?.split(" ")[0] || "N/A",
            gradient: ZM_COLORS.gradient.purple,
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${item.gradient} rounded-2xl p-6 text-white shadow-soft hover:shadow-soft-hover transition-all duration-300 w-full`}
          >
            <p className="text-white/90 text-sm mb-2">{item.label}</p>
            <p className="text-4xl font-bold">{item.value}</p>
            {item.label === "Top Performer" && asm.topPerformer && (
              <p className="text-white/80 text-sm mt-2">
                {asm.topPerformer.performance}% Performance
              </p>
            )}
          </motion.div>
        ))}
      </div>

      {/* ASM Performance Table */}
      {asmList.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-soft overflow-hidden w-full"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">
              ASM Performance Details
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-gray-600 font-medium">ASM Name</th>
                  <th className="text-left px-6 py-4 text-gray-600 font-medium">District</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Performance</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Calls</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Visits</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Deals</th>
                  <th className="text-right px-6 py-4 text-gray-600 font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {asmList.map((asm, i) => {
                  const targets = asm.targets || {};
                  return (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{asm.name}</td>
                      <td className="px-6 py-4 text-gray-600">{asm.district}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-20 bg-gray-200 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${asm.performance || 0}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-2 ${
                                (asm.performance || 0) >= 90
                                  ? "bg-red-500"
                                  : (asm.performance || 0) >= 80
                                  ? "bg-red-500"
                                  : (asm.performance || 0) >= 70
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            />
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              (asm.performance || 0) >= 90
                                ? "text-red-600"
                                : (asm.performance || 0) >= 80
                                ? "text-red-600"
                                : (asm.performance || 0) >= 70
                                ? "text-yellow-600"
                                : "text-red-600"
                            }`}
                          >
                            {asm.performance || 0}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {targets.calls_achieved || 0}/{targets.calls_target || 0}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {targets.visits_achieved || 0}/{targets.visits_target || 0}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {targets.deals_achieved || 0}/{targets.deals_target || 0}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        ₹{((targets.revenue_achieved || 0) / 100000).toFixed(1)}L
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Performance Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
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
                  <Cell key={`cell-${index}`} fill={zmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Performance Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart
              data={[
                { month: "Jan", performance: 78 },
                { month: "Feb", performance: 82 },
                { month: "Mar", performance: 79 },
                { month: "Apr", performance: 85 },
                { month: "May", performance: 83 },
                { month: "Jun", performance: asm.averagePerformance || 0 },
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
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Line
                type="monotone"
                dataKey="performance"
                stroke="#DC2626"
                strokeWidth={2}
                dot={{ fill: "#DC2626" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Zone Analytics Report Component
function ZoneAnalyticsReport({ dashboardData }) {
  const { zone = {}, rawData = {} } = dashboardData;
  const asmList = rawData.asmList || [];

  const districtData = asmList.reduce((acc, asm) => {
    if (asm.district) {
      acc.push({
        name: asm.district,
        performance: asm.performance || 0,
        revenue: (asm.targets?.revenue_achieved || 0) / 100000,
        asm: asm.name,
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
      {/* Zone Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Total Districts",
            value: zone.totalDistricts || 0,
            gradient: ZM_COLORS.gradient.primary,
          },
          {
            label: "Active Districts",
            value: zone.activeDistricts || 0,
            gradient: ZM_COLORS.gradient.success,
          },
          {
            label: "Total Offices",
            value: zone.totalOffices || 0,
            gradient: ZM_COLORS.gradient.info,
          },
          {
            label: "Growth Rate",
            value: `+${zone.growthRate || 0}%`,
            gradient: ZM_COLORS.gradient.purple,
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${stat.gradient} rounded-2xl p-6 text-white shadow-soft hover:shadow-soft-hover transition-all duration-300 w-full`}
          >
            <p className="text-white/90 text-sm mb-2">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* District Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          District Performance
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={districtData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" stroke="#6B7280" />
            <YAxis yAxisId="left" stroke="#6B7280" />
            <YAxis yAxisId="right" orientation="right" stroke="#6B7280" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Legend />
            <Bar
              yAxisId="left"
              dataKey="performance"
              fill="#DC2626"
              name="Performance %"
              radius={[8, 8, 0, 0]}
            />
            <Bar
              yAxisId="right"
              dataKey="revenue"
              fill="#7C3AED"
              name="Revenue (Lakhs)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Zone Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Zone Coverage
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: "Covered", value: zone.activeDistricts || 0 },
                  { name: "Uncovered", value: (zone.totalDistricts || 0) - (zone.activeDistricts || 0) },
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
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Office Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={districtData.map(district => ({
                name: district.name,
                offices: Math.floor(Math.random() * 5) + 1, // Mock data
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
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar dataKey="offices" fill="#F97316" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ZM Activity Report Component
function ZMActivityReport({ dashboardData }) {
  const { activities = {} } = dashboardData;

  const activityCards = [
    {
      label: "Zone Meetings",
      count: activities.zoneMeetings || 0,
      icon: "👥",
      gradient: ZM_COLORS.gradient.primary,
    },
    {
      label: "Team Reviews",
      count: activities.teamReviews || 0,
      icon: "📊",
      gradient: ZM_COLORS.gradient.info,
    },
    {
      label: "Market Visits",
      count: activities.marketVisits || 0,
      icon: "🏢",
      gradient: ZM_COLORS.gradient.success,
    },
    {
      label: "Training Sessions",
      count: activities.trainingSessions || 0,
      icon: "🎓",
      gradient: ZM_COLORS.gradient.purple,
    },
  ];

  const activityTrend = [
    { week: "Week 1", meetings: 3, reviews: 2, visits: 4, training: 1 },
    { week: "Week 2", meetings: 2, reviews: 3, visits: 3, training: 2 },
    { week: "Week 3", meetings: 4, reviews: 2, visits: 5, training: 1 },
    { week: "Week 4", meetings: 3, reviews: 1, visits: 3, training: 2 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activityCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-soft hover:shadow-soft-hover transition-all duration-300 w-full`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/90 text-sm mb-2">{card.label}</p>
                <p className="text-3xl font-bold">{card.count}</p>
              </div>
              <span className="text-3xl opacity-90">{card.icon}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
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
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="meetings"
              stroke="#DC2626"
              strokeWidth={2}
              name="Meetings"
            />
            <Line
              type="monotone"
              dataKey="reviews"
              stroke="#16A34A"
              strokeWidth={2}
              name="Reviews"
            />
            <Line
              type="monotone"
              dataKey="visits"
              stroke="#F97316"
              strokeWidth={2}
              name="Market Visits"
            />
            <Line
              type="monotone"
              dataKey="training"
              stroke="#7C3AED"
              strokeWidth={2}
              name="Training"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Activity Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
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
                  <Cell key={`cell-${index}`} fill={zmChartColors[index]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "12px",
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Activity Completion Rate
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={activityCards.map(card => ({
                name: card.label.split(' ')[0],
                completion: Math.min(100, (card.count / 20) * 100), // Mock completion rate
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
                  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar dataKey="completion" fill="#16A34A" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ZM Targets Report Component
function ZMTargetsReport({ dashboardData }) {
  const { performance = {}, rawData = {} } = dashboardData;
  const zmPerformance = rawData.zmPerformance || {};

  const detailedMetrics = Object.keys(zmPerformance).reduce((acc, key) => {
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
      acc[baseKey][type] = zmPerformance[key] || 0;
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
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total Targets",
            value: performance.totalTargets || 0,
            gradient: ZM_COLORS.gradient.primary,
          },
          {
            label: "Total Achieved",
            value: performance.totalAchieved || 0,
            gradient: ZM_COLORS.gradient.success,
          },
          {
            label: "Overall Completion",
            value: `${performance.completionRate || 0}%`,
            gradient: ZM_COLORS.gradient.purple,
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-gradient-to-br ${item.gradient} rounded-2xl p-6 text-white shadow-soft hover:shadow-soft-hover transition-all duration-300 w-full`}
          >
            <p className="text-white/90 text-sm mb-2">{item.label}</p>
            <p className="text-4xl font-bold">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Target Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-6 border border-gray-200 shadow-soft w-full"
      >
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Target Progress Overview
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
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value, name) => [name === 'progress' ? `${value}%` : value, name === 'progress' ? 'Progress' : name]}
            />
            <Bar dataKey="progress" fill="#DC2626" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Detailed Metrics Table */}
      {metricsArray.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-gray-200 shadow-soft overflow-hidden w-full"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100/50 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">
              Detailed Zone Metrics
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
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-700">{metric.name}</td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.name.includes('Revenue') ? `₹${(metric.target / 100000).toFixed(1)}L` : metric.target}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.name.includes('Revenue') ? `₹${(metric.achieved / 100000).toFixed(1)}L` : metric.achieved}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-2 ${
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
                            className={`text-sm font-medium ${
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
        </motion.div>
      )}
    </motion.div>
  );
}