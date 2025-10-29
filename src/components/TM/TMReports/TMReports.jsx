import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Sample metrics data for CSE reports
const metrics = [
  { key: "checklist_completed", label: "Start-of-Day Checklist" },
  { key: "network_monitored", label: "Network Monitoring" },
  { key: "tickets_reviewed", label: "Tickets Reviewed" },
  { key: "issues_logged", label: "Issues Logged" },
  { key: "notifications_sent", label: "ASM/Partner Notifications" },
  { key: "documentation_updated", label: "Documentation Updated" },
  { key: "tasks_completed", label: "Tasks Completed" },
  { key: "visit_reports", label: "Visit Reports" },
];

// Generate dummy CSE data
const generateCSEData = (cseId, date) => {
  return {
    cseId,
    date: date || new Date().toISOString().split('T')[0],
    checklist_completed_target: Math.floor(Math.random() * 10) + 5,
    checklist_completed_achieved: Math.floor(Math.random() * 10) + 4,
    network_monitored_target: Math.floor(Math.random() * 15) + 8,
    network_monitored_achieved: Math.floor(Math.random() * 15) + 6,
    tickets_reviewed_target: Math.floor(Math.random() * 20) + 10,
    tickets_reviewed_achieved: Math.floor(Math.random() * 20) + 8,
    issues_logged_target: Math.floor(Math.random() * 12) + 5,
    issues_logged_achieved: Math.floor(Math.random() * 12) + 4,
    notifications_sent_target: Math.floor(Math.random() * 8) + 3,
    notifications_sent_achieved: Math.floor(Math.random() * 8) + 2,
    documentation_updated_target: Math.floor(Math.random() * 10) + 5,
    documentation_updated_achieved: Math.floor(Math.random() * 10) + 4,
    tasks_completed_target: Math.floor(Math.random() * 15) + 8,
    tasks_completed_achieved: Math.floor(Math.random() * 15) + 7,
    visit_reports_target: Math.floor(Math.random() * 6) + 2,
    visit_reports_achieved: Math.floor(Math.random() * 6) + 1,
  };
};

// Generate dummy technical issues data
const generateTechnicalIssues = (cseIds) => {
  const statuses = ["resolved", "in_progress", "pending", "escalated"];
  const priorities = ["high", "medium", "low"];
  const issues = [];
  
  cseIds.forEach(cseId => {
    const issueCount = Math.floor(Math.random() * 8) + 3;
    
    for (let i = 0; i < issueCount; i++) {
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const priority = priorities[Math.floor(Math.random() * priorities.length)];
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30));
      
      issues.push({
        id: `TI${cseId.slice(3)}${i + 1}`,
        cseId,
        cseName: `CSE ${cseId.slice(3)}`,
        title: `Technical Issue ${i + 1}`,
        description: `Network connectivity issue reported and being monitored`,
        date: date.toISOString().split('T')[0],
        status: status,
        priority: priority,
        resolution_time: Math.floor(Math.random() * 48) + 2,
        assigned_partner: `Partner ${Math.floor(Math.random() * 10) + 1}`,
        branch: `Branch ${Math.floor(Math.random() * 5) + 1}`,
        zone: `Zone ${Math.floor(Math.random() * 4) + 1}`
      });
    }
  });
  
  return issues;
};

// Dummy CSE data
const demoCSEs = [
  { id: "CSE001", name: "Rajesh Kumar", zone: "North Zone", district: "Delhi Central" },
  { id: "CSE002", name: "Priya Sharma", zone: "South Zone", district: "Bangalore South" },
  { id: "CSE003", name: "Amit Patel", zone: "East Zone", district: "Kolkata East" },
  { id: "CSE004", name: "Sneha Reddy", zone: "West Zone", district: "Mumbai West" },
  { id: "CSE005", name: "Vikram Singh", zone: "Central Zone", district: "Hyderabad Central" },
  { id: "CSE006", name: "Anjali Mehta", zone: "North Zone", district: "Delhi North" },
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

function TMReports() {
  const [activeTab, setActiveTab] = useState("technicalIssues");
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setDate(new Date().getDate() - 30))
      .toISOString()
      .split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [selectedCSE, setSelectedCSE] = useState("all");
  const [technicalIssues, setTechnicalIssues] = useState([]);
  const [filteredIssues, setFilteredIssues] = useState([]);
  const [cseData, setCseData] = useState({});
  const [loading, setLoading] = useState(false);
  const [expandedCSEs, setExpandedCSEs] = useState(new Set());

  // Initialize data
  useEffect(() => {
    initializeData();
  }, []);

  // Filter issues by date range and CSE
  useEffect(() => {
    if (technicalIssues.length > 0) {
      const filtered = technicalIssues.filter((issue) => {
        const issueDate = issue.date;
        const dateInRange = issueDate >= dateRange.start && issueDate <= dateRange.end;
        const cseMatch = selectedCSE === "all" || issue.cseId === selectedCSE;
        return dateInRange && cseMatch;
      });
      setFilteredIssues(filtered);
    }
  }, [dateRange, selectedCSE, technicalIssues]);

  const initializeData = () => {
    setLoading(true);
    
    // Generate technical issues for all CSEs
    const allCSEIds = demoCSEs.map(cse => cse.id);
    const issues = generateTechnicalIssues(allCSEIds);
    setTechnicalIssues(issues);
    
    // Generate CSE data for all CSEs
    const cseDataMap = {};
    allCSEIds.forEach(cseId => {
      cseDataMap[cseId] = generateCSEData(cseId);
    });
    setCseData(cseDataMap);
    
    setLoading(false);
  };

  const calculateSummary = (issues) => {
    const totalIssues = issues.length;
    const resolvedIssues = issues.filter(issue => issue.status === "resolved").length;
    const inProgressIssues = issues.filter(issue => issue.status === "in_progress").length;
    const pendingIssues = issues.filter(issue => issue.status === "pending").length;
    
    const avgResolutionTime = issues.length > 0 
      ? issues.reduce((sum, issue) => sum + issue.resolution_time, 0) / issues.length 
      : 0;

    // Calculate CSE-wise stats
    const cseStats = {};
    issues.forEach(issue => {
      if (!cseStats[issue.cseId]) {
        cseStats[issue.cseId] = {
          cseName: issue.cseName,
          total: 0,
          resolved: 0,
          inProgress: 0,
          pending: 0,
          totalResolutionTime: 0
        };
      }
      
      cseStats[issue.cseId].total++;
      cseStats[issue.cseId].totalResolutionTime += issue.resolution_time;
      
      if (issue.status === "resolved") {
        cseStats[issue.cseId].resolved++;
      } else if (issue.status === "in_progress") {
        cseStats[issue.cseId].inProgress++;
      } else if (issue.status === "pending") {
        cseStats[issue.cseId].pending++;
      }
    });
    
    return {
      totalIssues,
      resolvedIssues,
      inProgressIssues,
      pendingIssues,
      resolutionRate: totalIssues > 0 ? (resolvedIssues / totalIssues) * 100 : 0,
      avgResolutionTime,
      cseStats
    };
  };

  const summary = calculateSummary(filteredIssues);

  const toggleCSEExpansion = (cseId) => {
    const newExpanded = new Set(expandedCSEs);
    if (newExpanded.has(cseId)) {
      newExpanded.delete(cseId);
    } else {
      newExpanded.add(cseId);
    }
    setExpandedCSEs(newExpanded);
  };

  const getZoneWiseStats = () => {
    const zoneStats = {};
    
    demoCSEs.forEach(cse => {
      if (!zoneStats[cse.zone]) {
        zoneStats[cse.zone] = {
          cseCount: 0,
          totalIssues: 0,
          resolvedIssues: 0,
          avgResolutionTime: 0
        };
      }
      
      zoneStats[cse.zone].cseCount++;
      
      // Calculate issue stats for this zone
      const zoneIssues = filteredIssues.filter(i => i.zone === cse.zone);
      zoneStats[cse.zone].totalIssues = zoneIssues.length;
      zoneStats[cse.zone].resolvedIssues = zoneIssues.filter(i => i.status === "resolved").length;
      zoneStats[cse.zone].avgResolutionTime = zoneIssues.length > 0 
        ? zoneIssues.reduce((sum, i) => sum + i.resolution_time, 0) / zoneIssues.length 
        : 0;
    });
    
    return zoneStats;
  };

  const zoneStats = getZoneWiseStats();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
    >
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
      
      <div className="max-w-10xl mx-auto mt-4">
        {/* Header */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 text-center sm:text-left"
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Technical Manager{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 relative">
              Reports
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-2">
            Comprehensive view of CSE performance and technical issue resolution
          </p>
        </motion.div>

        {/* Enhanced Navigation Tabs */}
        <NeoCard className="overflow-hidden mb-8" hover={false}>
          <div className="flex flex-wrap bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            {[
              { key: "technicalIssues", label: "🔧 Technical Issues", icon: "🔧" },
              { key: "cseReports", label: "📊 CSE Reports", icon: "📊" },
              { key: "teamPerformance", label: "👥 Team Performance", icon: "👥" },
            ].map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`px-4 sm:px-6 py-3 sm:py-4 font-semibold text-sm sm:text-base transition-all duration-300 relative flex-1 min-w-[120px] ${
                  activeTab === tab.key
                    ? "text-red-600 bg-white shadow-neo-dark"
                    : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                }`}
                onClick={() => setActiveTab(tab.key)}
              >
                {activeTab === tab.key && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-700 rounded-t-full"
                  />
                )}
                <span className="flex items-center justify-center gap-2">
                  {tab.icon}
                  <span className="hidden sm:inline">{tab.label.replace(tab.icon, '').trim()}</span>
                </span>
              </motion.button>
            ))}
          </div>
        </NeoCard>

        {/* Enhanced Filters */}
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
                <div className="flex flex-col flex-1">
                  <span className="text-gray-700 font-medium mb-2 text-sm">Filter by CSE</span>
                  <EnhancedDropdown
                    value={selectedCSE}
                    onChange={(e) => setSelectedCSE(e.target.value)}
                    options={[
                      { value: "all", label: "All CSEs" },
                      ...demoCSEs.map(cse => ({
                        value: cse.id,
                        label: `${cse.name} - ${cse.zone}`
                      }))
                    ]}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={initializeData}
                className="
                  bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 
                  text-white px-6 py-3 rounded-2xl font-semibold 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300 w-full sm:w-auto
                "
              >
                Apply Filters
              </motion.button>
            </div>
          </div>
        </NeoCard>

        {/* Technical Issues Content */}
        <AnimatePresence mode="wait">
          {activeTab === "technicalIssues" && (
            <motion.div
              key="technicalIssues"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <NeoCard className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                    Technical Issue Resolution
                    {selectedCSE !== "all" && (
                      <span className="text-red-600 ml-2">
                        - {demoCSEs.find(cse => cse.id === selectedCSE)?.name}
                      </span>
                    )}
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={initializeData}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl font-medium text-sm mt-2 sm:mt-0 shadow-neo-dark"
                  >
                    🔄 Refresh Data
                  </motion.button>
                </div>

                {loading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-4 text-gray-600"
                  >
                    Loading technical issues data...
                  </motion.div>
                )}

                {/* Enhanced Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {[
                    {
                      label: "Total Issues",
                      value: summary.totalIssues,
                      gradient: "from-red-500 to-red-600",
                      icon: "📝",
                    },
                    {
                      label: "Resolved Issues",
                      value: summary.resolvedIssues,
                      gradient: "from-green-500 to-green-600",
                      icon: "✅",
                    },
                    {
                      label: "Resolution Rate",
                      value: `${summary.resolutionRate.toFixed(1)}%`,
                      gradient: "from-purple-500 to-purple-600",
                      icon: "%",
                    },
                    {
                      label: "Avg Resolution Time",
                      value: `${summary.avgResolutionTime.toFixed(1)}h`,
                      gradient: "from-orange-500 to-orange-600",
                      icon: "⏱️",
                    },
                  ].map((card, i) => (
                    <EnhancedKPICard
                      key={card.label}
                      title={card.label}
                      value={card.value}
                      change="This Month"
                      gradient={card.gradient}
                      icon={card.icon}
                      delay={i * 0.1}
                    />
                  ))}
                </div>

                {/* Enhanced Zone-wise Performance */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Zone-wise Performance</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Object.entries(zoneStats).map(([zone, stats]) => (
                      <NeoCard key={zone} className="p-4">
                        <h4 className="font-semibold text-gray-800 text-sm mb-3">{zone}</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">CSEs:</span>
                            <span className="font-medium">{stats.cseCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Issues:</span>
                            <span className="font-medium">{stats.totalIssues}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Resolved:</span>
                            <span className="font-medium text-green-600">{stats.resolvedIssues}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Avg Time:</span>
                            <span className="font-medium">{stats.avgResolutionTime.toFixed(1)}h</span>
                          </div>
                        </div>
                      </NeoCard>
                    ))}
                  </div>
                </div>

                {/* Enhanced CSE-wise Issues */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">CSE-wise Issue Resolution</h3>
                  <div className="space-y-4">
                    {Object.entries(summary.cseStats).map(([cseId, stats]) => (
                      <NeoCard key={cseId} className="p-4">
                        <div 
                          className="flex justify-between items-center cursor-pointer"
                          onClick={() => toggleCSEExpansion(cseId)}
                        >
                          <div>
                            <h4 className="font-semibold text-gray-800">{stats.cseName}</h4>
                            <p className="text-sm text-gray-600">
                              Total: {stats.total} | 
                              Resolved: {stats.resolved} | 
                              Rate: {stats.total > 0 ? ((stats.resolved / stats.total) * 100).toFixed(1) : 0}%
                            </p>
                          </div>
                          <motion.div
                            animate={{ rotate: expandedCSEs.has(cseId) ? 180 : 0 }}
                            className="text-gray-500"
                          >
                            ▼
                          </motion.div>
                        </div>
                        
                        <AnimatePresence>
                          {expandedCSEs.has(cseId) && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-4"
                            >
                              <h5 className="font-medium text-gray-700 mb-2 text-sm">Recent Activities:</h5>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {filteredIssues
                                  .filter(issue => issue.cseId === cseId)
                                  .slice(0, 4)
                                  .map(issue => (
                                    <NeoCard key={issue.id} className="p-3" hover={false}>
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <p className="font-medium text-sm">{issue.title}</p>
                                          <p className="text-xs text-gray-600 mt-1">{issue.branch}</p>
                                        </div>
                                        <span className={`px-2 py-1 rounded-full text-xs ${
                                          issue.status === "resolved" 
                                            ? "bg-green-100 text-green-800"
                                            : issue.status === "in_progress"
                                            ? "bg-yellow-100 text-yellow-800"
                                            : "bg-red-100 text-red-800"
                                        }`}>
                                          {issue.status.replace('_', ' ')}
                                        </span>
                                      </div>
                                      <div className="mt-2 text-xs space-y-1">
                                        <div className="flex justify-between">
                                          <span className="text-gray-600">Priority:</span>
                                          <span className={`font-medium ${
                                            issue.priority === "high" 
                                              ? "text-red-600"
                                              : issue.priority === "medium"
                                              ? "text-yellow-600"
                                              : "text-green-600"
                                          }`}>
                                            {issue.priority}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span className="text-gray-600">Resolution:</span>
                                          <span>{issue.resolution_time}h</span>
                                        </div>
                                      </div>
                                    </NeoCard>
                                  ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </NeoCard>
                    ))}
                  </div>
                </div>

                {/* Enhanced Technical Issues Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50 rounded-xl">
                      <tr>
                        {[
                          "ID",
                          "CSE",
                          "Title",
                          "Branch",
                          "Zone",
                          "Date",
                          "Priority",
                          "Status",
                          "Resolution Time",
                          "Assigned Partner",
                        ].map((header) => (
                          <th
                            key={header}
                            className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredIssues.map((issue) => (
                        <motion.tr
                          key={issue.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-gray-50/50 transition-colors duration-200"
                        >
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-900 font-medium text-sm">
                            #{issue.id}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <div className="flex flex-col">
                              <div className="text-gray-900 font-medium text-sm">
                                {issue.cseName}
                              </div>
                              <div className="text-gray-500 text-xs">
                                {issue.cseId}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <div className="flex flex-col">
                              <div className="text-gray-900 font-medium text-sm">
                                {issue.title}
                              </div>
                              <div className="text-gray-500 text-xs max-w-xs truncate">
                                {issue.description}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 text-sm">
                            {issue.branch}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 text-sm">
                            {issue.zone}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-sm">
                            {new Date(issue.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                issue.priority === "high"
                                  ? "bg-red-100 text-red-800"
                                  : issue.priority === "medium"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                              }`}
                            >
                              {issue.priority?.toUpperCase() || "LOW"}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                issue.status === "resolved"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : issue.status === "in_progress"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {issue.status?.replace('_', ' ').toUpperCase() || "PENDING"}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap font-semibold text-sm">
                            {issue.resolution_time}h
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 text-sm">
                            {issue.assigned_partner}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {!loading && filteredIssues.length === 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-8 text-gray-500 text-base"
                  >
                    No technical issues found for the selected criteria
                  </motion.div>
                )}
              </NeoCard>
            </motion.div>
          )}

          {/* CSE Reports Content */}
          {activeTab === "cseReports" && (
            <motion.div
              key="cseReports"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <NeoCard className="p-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                  CSE Daily Activity Reports
                  {selectedCSE !== "all" && (
                    <span className="text-red-600 ml-2">
                      - {demoCSEs.find(cse => cse.id === selectedCSE)?.name}
                    </span>
                  )}
                </h2>

                {Object.keys(cseData).length > 0 ? (
                  <div className="space-y-6">
                    {/* CSE Selection for Reports */}
                    {selectedCSE === "all" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                        {demoCSEs.slice(0, 6).map(cse => (
                          <NeoCard
                            key={cse.id}
                            className={`p-4 cursor-pointer transition-all duration-300 ${
                              expandedCSEs.has(cse.id) 
                                ? "border-red-500 bg-red-50" 
                                : ""
                            }`}
                            onClick={() => toggleCSEExpansion(cse.id)}
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <h3 className="font-semibold text-gray-800 text-sm">{cse.name}</h3>
                                <p className="text-xs text-gray-600 mt-1">{cse.zone}</p>
                                <p className="text-xs text-gray-500">{cse.district}</p>
                              </div>
                              <motion.div
                                animate={{ rotate: expandedCSEs.has(cse.id) ? 180 : 0 }}
                                className="text-gray-500"
                              >
                                ▼
                              </motion.div>
                            </div>
                            
                            <AnimatePresence>
                              {expandedCSEs.has(cse.id) && cseData[cse.id] && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-3"
                                >
                                  <CSEDetails cseData={cseData[cse.id]} cseName={cse.name} />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </NeoCard>
                        ))}
                      </div>
                    )}

                    {/* Single CSE Report View */}
                    {selectedCSE !== "all" && cseData[selectedCSE] && (
                      <CSEDetails 
                        cseData={cseData[selectedCSE]} 
                        cseName={demoCSEs.find(cse => cse.id === selectedCSE)?.name} 
                      />
                    )}

                    {selectedCSE === "all" && !expandedCSEs.size && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-8 text-gray-500"
                      >
                        Click on a CSE card to view their daily activity details
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-6 text-gray-500 text-base"
                  >
                    No CSE data available for the selected criteria
                  </motion.div>
                )}
              </NeoCard>
            </motion.div>
          )}

          {/* Team Performance Content */}
          {activeTab === "teamPerformance" && (
            <motion.div
              key="teamPerformance"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <NeoCard className="p-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                  CSE Team Performance Overview
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {demoCSEs.map(cse => {
                    const cseIssues = filteredIssues.filter(i => i.cseId === cse.id);
                    const cseReport = cseData[cse.id];
                    
                    const totalIssues = cseIssues.length;
                    const resolvedIssues = cseIssues.filter(i => i.status === "resolved").length;
                    const avgResolutionTime = cseIssues.length > 0 
                      ? cseIssues.reduce((sum, i) => sum + i.resolution_time, 0) / cseIssues.length 
                      : 0;
                    
                    const achievementRate = cseReport ? (
                      (metrics.reduce((sum, m) => sum + (Number(cseReport[`${m.key}_achieved`]) || 0), 0) /
                      metrics.reduce((sum, m) => sum + (Number(cseReport[`${m.key}_target`]) || 1), 1)) * 100
                    ) : 0;

                    return (
                      <NeoCard key={cse.id} className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-semibold text-gray-800 text-sm">{cse.name}</h3>
                            <p className="text-xs text-gray-600 mt-1">{cse.zone} • {cse.district}</p>
                          </div>
                          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                            {totalIssues} Issues
                          </span>
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="text-center">
                            <div className="text-xl font-bold text-green-600">
                              {achievementRate.toFixed(1)}%
                            </div>
                            <div className="text-xs text-gray-600 mt-1">Activity Achievement</div>
                          </div>
                          <div className="text-center">
                            <div className="text-xl font-bold text-red-600">
                              {resolvedIssues}/{totalIssues}
                            </div>
                            <div className="text-xs text-gray-600 mt-1">Issues Resolved</div>
                          </div>
                        </div>

                        {/* Resolution Progress */}
                        <div className="mb-3">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-gray-600">Resolution Rate</span>
                            <span className="font-medium">
                              {totalIssues > 0 ? ((resolvedIssues / totalIssues) * 100).toFixed(1) : 0}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 shadow-inner">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${totalIssues > 0 ? (resolvedIssues / totalIssues) * 100 : 0}%` }}
                              transition={{ duration: 0.5 }}
                              className="bg-green-500 h-2 rounded-full"
                            />
                          </div>
                        </div>

                        {/* Recent Activities */}
                        <div className="mt-3">
                          <h4 className="font-medium text-gray-700 text-xs mb-2">Recent Activities:</h4>
                          <div className="space-y-1">
                            {cseIssues.slice(0, 3).map(issue => (
                              <div key={issue.id} className="flex justify-between items-center text-xs">
                                <span className="truncate flex-1 mr-2">{issue.title}</span>
                                <span className={`px-1 rounded text-xs ${
                                  issue.status === "resolved" 
                                    ? "bg-green-100 text-green-800"
                                    : issue.status === "in_progress"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                                }`}>
                                  {issue.status.slice(0, 1)}
                                </span>
                              </div>
                            ))}
                            {cseIssues.length > 3 && (
                              <div className="text-xs text-gray-500 text-center">
                                +{cseIssues.length - 3} more issues
                              </div>
                            )}
                          </div>
                        </div>
                      </NeoCard>
                    );
                  })}
                </div>
              </NeoCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Enhanced CSE Details Component
function CSEDetails({ cseData, cseName }) {
  const totalTarget = metrics.reduce(
    (sum, m) => sum + (Number(cseData[`${m.key}_target`]) || 0),
    0
  );
  
  const totalAchieved = metrics.reduce(
    (sum, m) => sum + (Number(cseData[`${m.key}_achieved`]) || 0),
    0
  );
  
  const achievementRate = totalTarget > 0 ? (totalAchieved / totalTarget) * 100 : 0;

  return (
    <NeoCard className="p-4 mt-3" hover={false}>
      <h3 className="font-semibold text-gray-800 text-sm mb-3">{cseName} - Daily Activity Report</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 p-3 rounded-xl">
          <h4 className="text-gray-700 font-medium mb-2 text-sm">Activity Summary</h4>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">{cseData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Targets:</span>
              <span className="font-medium">{totalTarget}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Achieved:</span>
              <span className="font-medium">{totalAchieved}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 p-3 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-white"
            >
              {achievementRate.toFixed(1)}%
            </motion.div>
            <p className="text-white/90 text-xs mt-1">Activity Achievement Rate</p>
          </div>
        </div>
      </div>

      {/* Detailed Metrics Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-xs">
          <thead className="bg-gray-50 rounded-xl">
            <tr>
              {["Activity", "Target", "Achieved", "Percentage"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-3 py-2 text-left font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {metrics.map((metric) => {
              const target = Number(cseData[`${metric.key}_target`]) || 0;
              const achieved = Number(cseData[`${metric.key}_achieved`]) || 0;
              const percentage = target > 0 ? (achieved / target) * 100 : 0;

              return (
                <motion.tr
                  key={metric.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="hover:bg-gray-50/50"
                >
                  <td className="px-3 py-2 font-medium text-gray-900 text-xs">
                    {metric.label}
                  </td>
                  <td className="px-3 py-2">{target}</td>
                  <td className="px-3 py-2">{achieved}</td>
                  <td className="px-3 py-2">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-1.5 mr-2 shadow-inner">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(percentage, 100)}%` }}
                          transition={{ duration: 0.5 }}
                          className="bg-red-500 h-1.5 rounded-full"
                        />
                      </div>
                      <span className="text-gray-600 text-xs min-w-[35px]">
                        {percentage.toFixed(1)}%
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
  );
}

export default TMReports;