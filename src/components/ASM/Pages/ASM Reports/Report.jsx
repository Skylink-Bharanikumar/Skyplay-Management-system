import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getSDCollections } from "./reportApi"; 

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

// Sample metrics data for DSR reports
const metrics = [
  { key: "sales", label: "Sales Calls" },
  { key: "leads", label: "New Leads" },
  { key: "meetings", label: "Meetings" },
  { key: "proposals", label: "Proposals Sent" },
];

function Dashboard({ partners = [], dsrData = {}, onPartnerUpdate }) {
  const [activeTab, setActiveTab] = useState("securityDeposits");
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setDate(new Date().getDate() - 7))
      .toISOString()
      .split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [sdCollections, setSdCollections] = useState([]);
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch SD collections
  useEffect(() => {
    fetchSDCollections();
  }, []);

  // Filter collections by date range
  useEffect(() => {
    if (sdCollections.length > 0) {
      const filtered = sdCollections.filter((collection) => {
        const collectionDate = collection.date;
        return collectionDate >= dateRange.start && collectionDate <= dateRange.end;
      });
      setFilteredCollections(filtered);
    }
  }, [dateRange, sdCollections]);

  const fetchSDCollections = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSDCollections();
      setSdCollections(data);
    } catch (err) {
      setError("Failed to fetch security deposit collections");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateSummary = (collections) => {
    const totalAmount = collections.reduce(
      (sum, collection) => sum + parseFloat(collection.amount || 0),
      0
    );
    
    const completedCollections = collections.filter(
      (collection) => collection.status === "completed"
    );
    
    const collectedAmount = completedCollections.reduce(
      (sum, collection) => sum + parseFloat(collection.amount || 0),
      0
    );
    
    const collectionRate = totalAmount > 0 ? (collectedAmount / totalAmount) * 100 : 0;
    
    return {
      totalAmount,
      collectedAmount,
      collectionRate,
      pendingCount: collections.filter(c => c.status === "pending").length,
      completedCount: completedCollections.length,
    };
  };

  const summary = calculateSummary(filteredCollections);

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
      
      <div className="max-w-10xl mx-auto">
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
            Reports &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
              Analytics
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-2">
            Security deposit collections and DSR performance reports
          </p>
        </motion.div>

        {/* Enhanced Navigation Tabs */}
        <NeoCard className="overflow-hidden mb-8" hover={false}>
          <div className="flex flex-wrap bg-gradient-to-r from-gray-50 to-white border-b border-gray-200/50">
            {[
              { key: "securityDeposits", label: "📊 Security Deposits", icon: "📊" },
              { key: "dsrReports", label: "📈 DSR Reports", icon: "📈" },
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
                    className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600 rounded-t-full"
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

        {/* Enhanced Date Range Filter */}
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
            <div className="flex items-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={fetchSDCollections}
                className="
                  bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 
                  text-white px-6 py-3 rounded-2xl font-semibold 
                  shadow-neo-dark hover:shadow-neo-medium
                  transition-all duration-300 w-full sm:w-auto
                "
              >
                Apply Filter
              </motion.button>
            </div>
          </div>
        </NeoCard>

        {/* Security Deposits Content */}
        <AnimatePresence mode="wait">
          {activeTab === "securityDeposits" && (
            <motion.div
              key="securityDeposits"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <NeoCard className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                    Security Deposit Collections
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={fetchSDCollections}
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
                    Loading security deposit collections...
                  </motion.div>
                )}

                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 shadow-neo-light"
                  >
                    {error}
                  </motion.div>
                )}

                {/* Enhanced Summary Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {[
                    {
                      label: "Total Security Deposits",
                      value: `₹${summary.totalAmount.toLocaleString()}`,
                      gradient: "from-blue-500 to-blue-600",
                      icon: "💰",
                    },
                    {
                      label: "Amount Collected",
                      value: `₹${summary.collectedAmount.toLocaleString()}`,
                      gradient: "from-green-500 to-green-600",
                      icon: "✅",
                    },
                    {
                      label: "Collection Rate",
                      value: `${summary.collectionRate.toFixed(1)}%`,
                      gradient: "from-purple-500 to-purple-600",
                      icon: "%",
                    },
                    {
                      label: "Completed Collections",
                      value: `${summary.completedCount}/${filteredCollections.length}`,
                      gradient: "from-orange-500 to-orange-600",
                      icon: "📊",
                    },
                  ].map((card, i) => (
                    <EnhancedKPICard
                      key={card.label}
                      title={card.label}
                      value={card.value}
                      change="This Week"
                      gradient={card.gradient}
                      icon={card.icon}
                      delay={i * 0.1}
                    />
                  ))}
                </div>

                {/* Enhanced SD Collections Table */}
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 text-sm">
                    <thead className="bg-gray-50 rounded-xl">
                      <tr>
                        {[
                          "ID",
                          "Partner",
                          "ASM",
                          "Zone Manager",
                          "Date",
                          "Amount",
                          "Status",
                          "Note",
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
                      {filteredCollections.map((collection) => (
                        <motion.tr
                          key={collection.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2 }}
                          className="hover:bg-gray-50/50 transition-colors duration-200"
                        >
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-900 font-medium text-sm">
                            #{collection.id}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <div className="flex flex-col">
                              <div className="text-gray-900 font-medium text-sm">
                                {collection.partner?.name || "N/A"}
                              </div>
                              <div className="text-gray-500 text-xs">
                                {collection.partner?.email || ""}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            {collection.asm?.user ? (
                              <div className="flex flex-col">
                                <div className="text-gray-900 text-sm">
                                  {collection.asm.user.first_name} {collection.asm.user.last_name}
                                </div>
                                <div className="text-gray-500 text-xs">
                                  @{collection.asm.user.username}
                                </div>
                              </div>
                            ) : (
                              "N/A"
                            )}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            {collection.zone_manager?.user ? (
                              <div className="flex flex-col">
                                <div className="text-gray-900 text-sm">
                                  {collection.zone_manager.user.first_name} {collection.zone_manager.user.last_name}
                                </div>
                                <div className="text-gray-500 text-xs">
                                  @{collection.zone_manager.user.username}
                                </div>
                              </div>
                            ) : (
                              "N/A"
                            )}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-sm">
                            {new Date(collection.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap font-semibold text-sm">
                            ₹{parseFloat(collection.amount).toLocaleString()}
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                collection.status === "completed"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : collection.status === "pending"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {collection.status?.toUpperCase() || "UNKNOWN"}
                            </span>
                          </td>
                          <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 text-sm max-w-xs truncate">
                            {collection.note || "-"}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {!loading && filteredCollections.length === 0 && (
                  <NeoCard className="text-center py-8">
                    <div className="text-5xl mb-4 opacity-40">📊</div>
                    <h3 className="text-lg font-medium text-gray-700 mb-2">
                      No Collections Found
                    </h3>
                    <p className="text-gray-500">
                      No security deposit collections found for the selected date range
                    </p>
                  </NeoCard>
                )}
              </NeoCard>
            </motion.div>
          )}

          {/* Enhanced DSR Reports Content */}
          {activeTab === "dsrReports" && (
            <motion.div
              key="dsrReports"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <NeoCard className="p-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                  Daily Sales Reports
                </h2>

                {dsrData && Object.keys(dsrData).length > 0 ? (
                  <div className="space-y-6">
                    {/* Enhanced DSR Summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <NeoCard className="p-4">
                        <h3 className="text-gray-800 font-medium mb-3 text-sm">
                          Report Summary
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Date:</span>
                            <span className="font-medium">{dsrData.date}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Targets:</span>
                            <span className="font-medium">
                              {metrics.reduce(
                                (sum, m) =>
                                  sum + (Number(dsrData[`${m.key}_target`]) || 0),
                                0
                              )}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Achieved:</span>
                            <span className="font-medium">
                              {metrics.reduce(
                                (sum, m) =>
                                  sum +
                                  (Number(dsrData[`${m.key}_achieved`]) || 0),
                                0
                              )}
                            </span>
                          </div>
                        </div>
                      </NeoCard>

                      <NeoCard className="p-4 flex items-center justify-center">
                        <div className="text-center">
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="text-3xl font-bold text-red-600"
                          >
                            {(
                              (metrics.reduce(
                                (sum, m) =>
                                  sum +
                                  (Number(dsrData[`${m.key}_achieved`]) || 0),
                                0
                              ) /
                                metrics.reduce(
                                  (sum, m) =>
                                    sum +
                                    (Number(dsrData[`${m.key}_target`]) || 0),
                                  1
                                )) *
                              100
                            ).toFixed(1)}
                            %
                          </motion.div>
                          <p className="text-gray-600 text-sm mt-1">
                            Achievement Rate
                          </p>
                        </div>
                      </NeoCard>
                    </div>

                    {/* Enhanced Detailed Metrics Table */}
                    <NeoCard className="overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 text-sm">
                          <thead className="bg-gray-50 rounded-xl">
                            <tr>
                              {["Metric", "Target", "Achieved", "Percentage"].map(
                                (header) => (
                                  <th
                                    key={header}
                                    className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider text-xs"
                                  >
                                    {header}
                                  </th>
                                )
                              )}
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {metrics.map((metric) => {
                              const target =
                                Number(dsrData[`${metric.key}_target`]) || 0;
                              const achieved =
                                Number(dsrData[`${metric.key}_achieved`]) || 0;
                              const percentage =
                                target > 0 ? (achieved / target) * 100 : 0;

                              return (
                                <motion.tr
                                  key={metric.key}
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.2 }}
                                  className="hover:bg-gray-50/50"
                                >
                                  <td className="px-4 sm:px-6 py-3 font-medium text-gray-900 text-sm">
                                    {metric.label}
                                  </td>
                                  <td className="px-4 sm:px-6 py-3 text-sm">{target}</td>
                                  <td className="px-4 sm:px-6 py-3 text-sm">{achieved}</td>
                                  <td className="px-4 sm:px-6 py-3">
                                    <div className="flex items-center">
                                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2 shadow-inner">
                                        <motion.div
                                          initial={{ width: 0 }}
                                          animate={{
                                            width: `${Math.min(percentage, 100)}%`,
                                          }}
                                          transition={{ duration: 0.5 }}
                                          className="bg-red-500 h-2 rounded-full"
                                        />
                                      </div>
                                      <span className="text-gray-600 text-xs min-w-[45px]">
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
                  </div>
                ) : (
                  <NeoCard className="text-center py-8">
                    <div className="text-5xl mb-4 opacity-40">📈</div>
                    <h3 className="text-lg font-medium text-gray-700 mb-2">
                      No DSR Data Available
                    </h3>
                    <p className="text-gray-500">
                      No DSR data available for the selected date range
                    </p>
                  </NeoCard>
                )}
              </NeoCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default Dashboard;