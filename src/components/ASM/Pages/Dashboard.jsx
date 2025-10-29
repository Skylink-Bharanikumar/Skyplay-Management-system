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

// Dummy data for demonstration
const dummyReportData = {
  fallbackValues: {
    dsrData: {
      calls_target: 50,
      calls_achieved: 42,
      visits_target: 20,
      visits_achieved: 18,
      deals_target: 10,
      deals_achieved: 8,
      revenue_target: 500000,
      revenue_achieved: 420000,
    },
    activities: {
      dailyMetrics: [
        {
          id: 1,
          title: "Client Calls",
          icon: "📞",
          count: 15,
          target: 20,
          completed: false,
        },
        {
          id: 2,
          title: "Site Visits",
          icon: "🏢",
          count: 8,
          target: 10,
          completed: false,
        },
        {
          id: 3,
          title: "Proposals Sent",
          icon: "📄",
          count: 12,
          target: 15,
          completed: false,
        },
        {
          id: 4,
          title: "Meetings",
          icon: "👥",
          count: 6,
          target: 8,
          completed: false,
        },
      ],
      weeklyPriorities: [
        {
          id: 1,
          title: "Complete quarterly review",
          completed: true,
          task: "Complete quarterly review",
        },
        {
          id: 2,
          title: "Client follow-ups",
          completed: true,
          task: "Client follow-ups",
        },
        {
          id: 3,
          title: "Team training session",
          completed: false,
          task: "Team training session",
        },
        {
          id: 4,
          title: "Market analysis report",
          completed: true,
          task: "Market analysis report",
        },
      ],
      assignedActivities: [
        {
          id: 1,
          title: "Prepare sales presentation",
          priority: "high",
          completed: true,
          task: "Prepare sales presentation",
        },
        {
          id: 2,
          title: "Update client database",
          priority: "medium",
          completed: false,
          task: "Update client database",
        },
        {
          id: 3,
          title: "Budget planning",
          priority: "high",
          completed: true,
          task: "Budget planning",
        },
        {
          id: 4,
          title: "Team meeting preparation",
          priority: "low",
          completed: true,
          task: "Team meeting preparation",
        },
      ],
      travelPlans: [
        {
          id: 1,
          destination: "Mumbai",
          purpose: "Client Meeting",
          date: "2024-01-15",
          status: "completed",
        },
        {
          id: 2,
          destination: "Delhi",
          purpose: "Business Conference",
          date: "2024-01-20",
          status: "upcoming",
        },
      ],
    },
    partners: [
      {
        uniqueId: "P001",
        id: "P001",
        name: "ABC Corporation",
        category: "primary",
        status: "active",
        amount: 250000,
        joinDate: "2023-05-15",
      },
      {
        uniqueId: "P002",
        id: "P002",
        name: "XYZ Ltd",
        category: "primary",
        status: "active",
        amount: 180000,
        joinDate: "2023-08-22",
      },
      {
        uniqueId: "P003",
        id: "P003",
        name: "Tech Solutions Inc",
        category: "secondary",
        status: "active",
        amount: 120000,
        joinDate: "2023-11-10",
      },
      {
        uniqueId: "P004",
        id: "P004",
        name: "Innovate Partners",
        category: "trial",
        status: "active",
        amount: 50000,
        joinDate: "2024-01-05",
      },
      {
        uniqueId: "P005",
        id: "P005",
        name: "Global Enterprises",
        category: "primary",
        status: "inactive",
        amount: 0,
        joinDate: "2023-03-18",
      },
    ],
    teamPerformance: 85,
  },
};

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
    whileHover={hover ? { y: -2 } : {}}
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

// Enhanced KPI Card Component
const EnhancedKPICard = ({ title, value, change, gradient, icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -2, scale: 1.02 }}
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

// API Integration
// const fetchReportDataFromAPI = async () => {
//   try {
//     const token = sessionStorage.getItem("token");
    
//     const response = await axiosapi.get('/api/dashboard/', {
//       params: { 
//         startDate: dateRange.start,
//         endDate: dateRange.end 
//       },
//       headers: {
//         'Authorization': `Bearer ${token}`
//       }
//     });

//     if (response.data.success) {
//       return response.data.data;
//     } else {
//       throw new Error(response.data.message || 'Failed to fetch report data');
//     }
//   } catch (apiError) {
//     console.error("API Error, falling back to demo data:", apiError);
//     throw new Error('API unavailable, using demo data');
//   }
// };

// Custom color palette - Light theme
const COLORS = {
  primary: "#DC2626",
  secondary: "#1F2937",
  accent: "#F97316",
  success: "#10B981",
  warning: "#F59E0B",
  info: "#3B82F6",
  purple: "#8B5CF6",
  gradient: {
    primary: "from-red-500 to-red-600",
    dark: "from-white to-gray-100",
    success: "from-green-500 to-green-600",
    info: "from-blue-500 to-blue-600",
    purple: "from-purple-500 to-purple-600",
    light: "from-white to-gray-50",
  },
};

const chartColors = [
  "#DC2626",
  "#F97316",
  "#10B981",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
];

export default function Reports({
  dsrData = null,
  activities = null,
  partners = null,
  teamPerformance = null,
  axiosapi = null,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [reportData, setReportData] = useState({});
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(true);

  // Calculate report metrics
  const calculateReportData = (
    dsrData,
    activities,
    partners,
    teamPerformance
  ) => {
    const dsrMetrics = {
      totalTargets: 0,
      totalAchieved: 0,
      completionRate: teamPerformance || 0,
    };

    if (dsrData) {
      Object.keys(dsrData).forEach((key) => {
        if (key.endsWith("_target"))
          dsrMetrics.totalTargets += Number(dsrData[key]) || 0;
        if (key.endsWith("_achieved"))
          dsrMetrics.totalAchieved += Number(dsrData[key]) || 0;
      });

      if (dsrMetrics.totalTargets > 0) {
        dsrMetrics.completionRate = Math.round(
          (dsrMetrics.totalAchieved / dsrMetrics.totalTargets) * 100
        );
      }
    }

    const activityMetrics = {
      dailyActivities: activities?.dailyMetrics || [],
      weeklyPriorities: activities?.weeklyPriorities || [],
      assignedActivities: activities?.assignedActivities || [],
      travelPlans: activities?.travelPlans || [],
    };

    const completedWeekly = activityMetrics.weeklyPriorities.filter(
      (p) => p.completed
    ).length;
    const completedAssigned = activityMetrics.assignedActivities.filter(
      (a) => a.completed
    ).length;

    activityMetrics.weeklyCompletionRate =
      activityMetrics.weeklyPriorities.length > 0
        ? Math.round(
            (completedWeekly / activityMetrics.weeklyPriorities.length) * 100
          )
        : 0;

    activityMetrics.assignedCompletionRate =
      activityMetrics.assignedActivities.length > 0
        ? Math.round(
            (completedAssigned / activityMetrics.assignedActivities.length) *
              100
          )
        : 0;

    const partnerMetrics = {
      totalPartners: partners?.length || 0,
      activePartners: 0,
      inactivePartners: 0,
      primaryPartners: 0,
      secondaryPartners: 0,
      trialPartners: 0,
      totalRevenue: 0,
    };

    if (partners && Array.isArray(partners)) {
      partnerMetrics.activePartners = partners.filter(
        (p) => p.status === "active"
      ).length;
      partnerMetrics.inactivePartners = partners.filter(
        (p) => p.status === "inactive"
      ).length;
      partnerMetrics.primaryPartners = partners.filter(
        (p) => p.category === "primary"
      ).length;
      partnerMetrics.secondaryPartners = partners.filter(
        (p) => p.category === "secondary"
      ).length;
      partnerMetrics.trialPartners = partners.filter(
        (p) => p.category === "trial"
      ).length;
      partnerMetrics.totalRevenue = partners.reduce(
        (sum, p) => sum + (p.amount || 0),
        0
      );
    }

    return {
      dsr: dsrMetrics,
      activities: activityMetrics,
      partners: partnerMetrics,
      rawData: { dsrData, activities, partners, teamPerformance },
    };
  };

  useEffect(() => {
    const fetchReportData = async () => {
      setLoading(true);

      const hasPropsData =
        (dsrData && Object.keys(dsrData).length > 0) ||
        (activities && Object.keys(activities).length > 0) ||
        (partners && partners.length > 0) ||
        teamPerformance !== null;

      const dataToUse = hasPropsData
        ? { dsrData, activities, partners, teamPerformance }
        : dummyReportData.fallbackValues;

      const calculatedData = calculateReportData(
        dataToUse.dsrData,
        dataToUse.activities,
        dataToUse.partners,
        dataToUse.teamPerformance
      );

      setReportData(calculatedData);
      setTimeout(() => setLoading(false), 800);
    };

    fetchReportData();
  }, [dsrData, activities, partners, teamPerformance, dateRange]);

  const exportReport = (format) => {
    if (format === "json") {
      const reportContent = JSON.stringify(reportData, null, 2);
      const blob = new Blob([reportContent], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `report_${new Date().toISOString().split("T")[0]}.json`;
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
          <p className="text-gray-600 text-lg">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 p-4 md:p-6">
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
            ASM{" "}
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
            Real-time business intelligence and performance metrics
          </p>
        </div>

        {/* Enhanced Controls Bar */}
        <NeoCard className="p-6 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
              <div className="flex flex-col sm:flex-row gap-4 flex-1">
                <div className="flex flex-col flex-1">
                  <span className="text-gray-700 font-medium mb-2 text-sm">Start Date</span>
                  <EnhancedDateInput
                    value={dateRange.start}
                    onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                  />
                </div>
                <div className="flex flex-col flex-1">
                  <span className="text-gray-700 font-medium mb-2 text-sm">End Date</span>
                  <EnhancedDateInput
                    value={dateRange.end}
                    onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => exportReport("json")}
                className="
                  bg-gradient-to-r from-red-500 to-red-600 text-white 
                  px-6 py-3 rounded-2xl font-medium 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300 mt-5
                "
              >
                Export JSON
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => exportReport("pdf")}
                className="
                  bg-gradient-to-r from-gray-600 to-gray-700 text-white 
                  px-6 py-3 rounded-2xl font-medium 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300 mt-5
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
              { key: "dsr", label: "DSR Analytics", icon: "📈" },
              { key: "activities", label: "Activities", icon: "📋" },
              { key: "partners", label: "Partners", icon: "🤝" },
              { key: "performance", label: "Performance", icon: "🎯" },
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
                <OverviewReport key="overview" reportData={reportData} />
              )}
              {activeTab === "dsr" && (
                <DSRReport key="dsr" reportData={reportData} />
              )}
              {activeTab === "activities" && (
                <ActivityReport key="activities" reportData={reportData} />
              )}
              {activeTab === "partners" && (
                <PartnerReport key="partners" reportData={reportData} />
              )}
              {activeTab === "performance" && (
                <PerformanceReport key="performance" reportData={reportData} />
              )}
            </AnimatePresence>
          </div>
        </NeoCard>
      </div>
    </div>
  );
}

// Overview Report Component
function OverviewReport({ reportData }) {
  const { dsr = {}, activities = {}, partners = {} } = reportData;

  const kpiCards = [
    {
      title: "DSR Performance",
      value: `${dsr.completionRate || 0}%`,
      change: "+12%",
      gradient: COLORS.gradient.primary,
      icon: "📈",
    },
    {
      title: "Active Partners",
      value: partners.activePartners || 0,
      change: "+5",
      gradient: COLORS.gradient.info,
      icon: "🤝",
    },
    {
      title: "Task Completion",
      value: `${activities.weeklyCompletionRate || 0}%`,
      change: "+8%",
      gradient: COLORS.gradient.success,
      icon: "✅",
    },
    {
      title: "Total Revenue",
      value: `₹${((partners.totalRevenue || 0) / 1000).toFixed(0)}K`,
      change: "+15%",
      gradient: COLORS.gradient.purple,
      icon: "💰",
    },
  ];

  const performanceData = [
    { name: "DSR", value: dsr.completionRate || 0 },
    { name: "Tasks", value: activities.weeklyCompletionRate || 0 },
    {
      name: "Partners",
      value:
        partners.activePartners > 0
          ? Math.round((partners.activePartners / partners.totalPartners) * 100)
          : 0,
    },
  ];

  const partnerDistribution = [
    { name: "Primary", value: partners.primaryPartners || 0 },
    { name: "Secondary", value: partners.secondaryPartners || 0 },
    { name: "Trial", value: partners.trialPartners || 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, i) => (
          <EnhancedKPICard key={i} {...card} delay={i * 0.1} />
        ))}
      </div>

      {/* Enhanced Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <NeoCard className="p-6">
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
                  boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar
                dataKey="value"
                fill="url(#colorGradient)"
                radius={[12, 12, 0, 0]}
              />
              <defs>
                <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DC2626" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>

        {/* Partner Distribution */}
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Partner Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={partnerDistribution}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {partnerDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index]} />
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

      {/* Enhanced Revenue Trend */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart
            data={[
              { month: "Jan", revenue: 150000 },
              { month: "Feb", revenue: 180000 },
              { month: "Mar", revenue: 220000 },
              { month: "Apr", revenue: 280000 },
              { month: "May", revenue: 350000 },
              { month: "Jun", revenue: partners.totalRevenue || 0 },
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
              dataKey="revenue"
              stroke="#DC2626"
              fill="url(#revenueGradient)"
            />
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DC2626" stopOpacity={0.8} />
                <stop offset="100%" stopColor="#DC2626" stopOpacity={0.1} />
              </linearGradient>
            </defs>
          </AreaChart>
        </ResponsiveContainer>
      </NeoCard>
    </motion.div>
  );
}

// DSR Report Component
function DSRReport({ reportData }) {
  const { dsr = {} } = reportData;
  const { rawData = {} } = reportData;
  const dsrData = rawData.dsrData || {};

  const detailedMetrics = Object.keys(dsrData).reduce((acc, key) => {
    if (key.endsWith("_target") || key.endsWith("_achieved")) {
      const baseKey = key.replace(/(_target|_achieved)/, "");
      const type = key.endsWith("_target") ? "target" : "achieved";

      if (!acc[baseKey]) {
        acc[baseKey] = {
          name:
            baseKey.charAt(0).toUpperCase() +
            baseKey.slice(1).replace(/_/g, " "),
          target: 0,
          achieved: 0,
        };
      }
      acc[baseKey][type] = dsrData[key] || 0;
    }
    return acc;
  }, {});

  const metricsArray = Object.values(detailedMetrics);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: "Total Targets",
            value: dsr.totalTargets || 0,
            gradient: "from-red-500 to-red-600",
            icon: "🎯"
          },
          {
            label: "Total Achieved",
            value: dsr.totalAchieved || 0,
            gradient: "from-red-500 to-red-600",
            icon: "✅"
          },
          {
            label: "Completion Rate",
            value: `${dsr.completionRate || 0}%`,
            gradient: "from-red-500 to-red-600",
            icon: "📊"
          },
        ].map((item, i) => (
          <EnhancedKPICard
            key={i}
            title={item.label}
            value={item.value}
            change="View Details"
            gradient={item.gradient}
            icon={item.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Detailed Metrics Table */}
      {metricsArray.length > 0 && (
        <NeoCard className="overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            <h3 className="text-lg font-semibold text-gray-800">
              Detailed Metrics
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-gray-600 font-medium">
                    Metric
                  </th>
                  <th className="text-right px-6 py-3 text-gray-600 font-medium">
                    Target
                  </th>
                  <th className="text-right px-6 py-3 text-gray-600 font-medium">
                    Achieved
                  </th>
                  <th className="text-right px-6 py-3 text-gray-600 font-medium">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody>
                {metricsArray.map((metric, i) => {
                  const progress =
                    metric.target > 0
                      ? Math.round((metric.achieved / metric.target) * 100)
                      : 0;
                  return (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{metric.name}</td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.target}
                      </td>
                      <td className="px-6 py-4 text-right text-gray-700">
                        {metric.achieved}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2 overflow-hidden shadow-inner">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.8, delay: i * 0.1 }}
                              className={`h-2 rounded-full ${
                                progress >= 80
                                  ? "bg-red-500"
                                  : progress >= 60
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            />
                          </div>
                          <span
                            className={`text-sm font-medium min-w-[40px] ${
                              progress >= 80
                                ? "text-red-600"
                                : progress >= 60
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

// Activity Report Component
function ActivityReport({ reportData }) {
  const { activities = {} } = reportData;

  const activityCards = [
    {
      label: "Daily Tasks",
      count: activities.dailyActivities?.length || 0,
      gradient: "from-red-500 to-red-600",
      icon: "📅",
    },
    {
      label: "Weekly Priorities",
      count: activities.weeklyPriorities?.length || 0,
      gradient: "from-red-500 to-red-600",
      icon: "📋",
    },
    {
      label: "Assigned",
      count: activities.assignedActivities?.length || 0,
      gradient: "from-red-500 to-red-600",
      icon: "✅",
    },
    {
      label: "Travel Plans",
      count: activities.travelPlans?.length || 0,
      gradient: "from-red-500 to-red-600",
      icon: "✈️",
    },
  ];

  const allActivities = [
    ...(activities.weeklyPriorities || []).map((a) => ({
      ...a,
      type: "Weekly",
    })),
    ...(activities.assignedActivities || []).map((a) => ({
      ...a,
      type: "Assigned",
    })),
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Enhanced Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activityCards.map((card, i) => (
          <EnhancedKPICard
            key={i}
            title={card.label}
            value={card.count}
            change="This Week"
            gradient={card.gradient}
            icon={card.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Activity List */}
      <NeoCard className="overflow-hidden">
        <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
          <h3 className="text-lg font-semibold text-gray-800">
            Recent Activities
          </h3>
        </div>
        <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
          {allActivities.slice(0, 10).map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl hover:bg-gray-50/50 transition-colors duration-200"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    activity.completed ? "bg-red-500" : "bg-yellow-500"
                  }`}
                />
                <span className="text-gray-700 text-sm">
                  {activity.title || activity.task}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {activity.type}
                </span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity.completed
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {activity.completed ? "Done" : "Pending"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </NeoCard>

      {/* Enhanced Completion Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Completion Rates
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={[
                { name: "Weekly", rate: activities.weeklyCompletionRate || 0 },
                {
                  name: "Assigned",
                  rate: activities.assignedCompletionRate || 0,
                },
              ]}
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
              />
              <Bar dataKey="rate" fill="#10B981" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>

        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Activity Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  {
                    name: "Daily",
                    value: activities.dailyActivities?.length || 0,
                  },
                  {
                    name: "Weekly",
                    value: activities.weeklyPriorities?.length || 0,
                  },
                  {
                    name: "Assigned",
                    value: activities.assignedActivities?.length || 0,
                  },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={70}
                dataKey="value"
                label
              >
                {[0, 1, 2].map((index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index]} />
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
    </motion.div>
  );
}

// Partner Report Component
function PartnerReport({ reportData }) {
  const { partners = {} } = reportData;

  const partnerStats = [
    {
      label: "Total Partners",
      value: partners.totalPartners || 0,
      gradient: "from-red-500 to-red-600",
      icon: "🤝"
    },
    {
      label: "Active",
      value: partners.activePartners || 0,
      gradient: "from-red-500 to-red-600",
      icon: "✅"
    },
    {
      label: "Primary",
      value: partners.primaryPartners || 0,
      gradient: "from-red-500 to-red-600",
      icon: "⭐"
    },
    {
      label: "Revenue",
      value: `₹${((partners.totalRevenue || 0) / 1000).toFixed(0)}K`,
      gradient: "from-red-500 to-red-600",
      icon: "💰"
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Enhanced Partner Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {partnerStats.map((stat, i) => (
          <EnhancedKPICard
            key={i}
            title={stat.label}
            value={stat.value}
            change="View Details"
            gradient={stat.gradient}
            icon={stat.icon}
            delay={i * 0.1}
          />
        ))}
      </div>

      {/* Enhanced Partner Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NeoCard className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Partner Status
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: "Active", value: partners.activePartners || 0 },
                  { name: "Inactive", value: partners.inactivePartners || 0 },
                ]}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                <Cell fill="#10B981" />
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
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Partner Categories
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={[
                { name: "Primary", value: partners.primaryPartners || 0 },
                { name: "Secondary", value: partners.secondaryPartners || 0 },
                { name: "Trial", value: partners.trialPartners || 0 },
              ]}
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
              />
              <Bar dataKey="value" fill="#8B5CF6" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </NeoCard>
      </div>

      {/* Enhanced Performance Radar */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Partner Performance Metrics
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart
            data={[
              { metric: "Engagement", value: 75 },
              { metric: "Revenue", value: 85 },
              { metric: "Activity", value: 65 },
              { metric: "Growth", value: 70 },
              { metric: "Retention", value: 80 },
            ]}
          >
            <PolarGrid stroke="#E5E7EB" />
            <PolarAngleAxis dataKey="metric" stroke="#6B7280" />
            <PolarRadiusAxis stroke="#6B7280" />
            <Radar
              name="Performance"
              dataKey="value"
              stroke="#DC2626"
              fill="#DC2626"
              fillOpacity={0.5}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                borderRadius: "12px",
                boxShadow: "0 8px 16px rgba(0, 0, 0, 0.1)",
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </NeoCard>
    </motion.div>
  );
}

// Performance Report Component
function PerformanceReport({ reportData }) {
  const { dsr = {}, activities = {}, partners = {} } = reportData;
  const { rawData = {} } = reportData;

  const trendData = [
    { month: "Jan", dsr: 65, activities: 70, partners: 60 },
    { month: "Feb", dsr: 70, activities: 75, partners: 65 },
    { month: "Mar", dsr: 75, activities: 80, partners: 70 },
    { month: "Apr", dsr: 80, activities: 75, partners: 75 },
    { month: "May", dsr: 85, activities: 85, partners: 80 },
    {
      month: "Jun",
      dsr: dsr.completionRate || 0,
      activities: activities.weeklyCompletionRate || 0,
      partners: 85,
    },
  ];

  const insights = [
    { text: "DSR performance improved by 12% this quarter", type: "success" },
    { text: "Partner engagement needs attention", type: "warning" },
    { text: "Activity completion rate above target", type: "success" },
    { text: "Revenue growth trending positively", type: "success" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Enhanced Performance Score */}
      <NeoCard className="p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Overall Performance Score
        </h3>
        <div className="relative inline-flex items-center justify-center">
          <svg className="w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="60"
              stroke="#E5E7EB"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="60"
              stroke="url(#performanceGradient)"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 60}`}
              strokeDashoffset={`${
                2 * Math.PI * 60 * (1 - (rawData.teamPerformance || 0) / 100)
              }`}
              strokeLinecap="round"
              initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
              animate={{
                strokeDashoffset: `${
                  2 * Math.PI * 60 * (1 - (rawData.teamPerformance || 0) / 100)
                }`,
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="performanceGradient">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute">
            <motion.p
              className="text-4xl font-bold text-gray-800"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
            >
              {rawData.teamPerformance || 0}%
            </motion.p>
          </div>
        </div>
      </NeoCard>

      {/* Enhanced Trend Chart */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          6-Month Performance Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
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
            <Legend />
            <Line
              type="monotone"
              dataKey="dsr"
              stroke="#DC2626"
              strokeWidth={3}
              dot={{ fill: "#DC2626", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, fill: "#DC2626" }}
            />
            <Line
              type="monotone"
              dataKey="activities"
              stroke="#10B981"
              strokeWidth={3}
              dot={{ fill: "#10B981", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, fill: "#10B981" }}
            />
            <Line
              type="monotone"
              dataKey="partners"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 6 }}
              activeDot={{ r: 8, fill: "#8B5CF6" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </NeoCard>

      {/* Enhanced Insights */}
      <NeoCard className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Insights</h3>
        <div className="space-y-3">
          {insights.map((insight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-3 p-4 rounded-xl ${
                insight.type === "success"
                  ? "bg-red-50 border-l-4 border-red-500"
                  : "bg-yellow-50 border-l-4 border-yellow-500"
              }`}
            >
              <span
                className={`text-2xl ${
                  insight.type === "success"
                    ? "text-red-500"
                    : "text-yellow-500"
                }`}
              >
                {insight.type === "success" ? "✓" : "!"}
              </span>
              <p className="text-gray-700 text-sm">{insight.text}</p>
            </motion.div>
          ))}
        </div>
      </NeoCard>
    </motion.div>
  );
}