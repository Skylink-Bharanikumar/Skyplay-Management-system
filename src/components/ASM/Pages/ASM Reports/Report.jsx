import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getSDCollections } from "./reportApi"; 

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
      <div className="max-w-10xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
              Analytics
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-500"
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

        {/* Navigation Tabs */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap border-b border-gray-200 bg-gray-50 rounded-t-2xl mb-8"
        >
          {["securityDeposits", "dsrReports"].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-3 sm:py-4 font-semibold text-sm sm:text-base transition-all duration-300 relative ${
                activeTab === tab
                  ? "text-red-600 bg-white rounded-t-lg"
                  : "text-gray-600 hover:text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-700 rounded-t-full"
                />
              )}
              {tab === "securityDeposits"
                ? "📊 Security Deposits"
                : "📈 DSR Reports"}
            </motion.button>
          ))}
        </motion.div>

        {/* Date Range Filter */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white p-4 sm:p-6 rounded-lg shadow-lg mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full max-w-full mx-auto"
        >
          <span className="text-gray-700 font-medium w-full sm:w-auto">Date Range:</span>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full sm:w-auto">
            <motion.input
              type="date"
              value={dateRange.start}
              onChange={(e) =>
                setDateRange({ ...dateRange, start: e.target.value })
              }
              whileFocus={{ scale: 1.02 }}
              className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full sm:w-40"
            />
            <span className="mx-0 sm:mx-2 text-gray-600">to</span>
            <motion.input
              type="date"
              value={dateRange.end}
              onChange={(e) =>
                setDateRange({ ...dateRange, end: e.target.value })
              }
              whileFocus={{ scale: 1.02 }}
              className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full sm:w-40"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchSDCollections}
            className="bg-gradient-to-r from-red-500 to-red-500 hover:from-red-600 hover:to-red-600 text-white px-6 py-2 rounded-lg font-semibold shadow-lg w-full sm:w-auto mt-2 sm:mt-0"
          >
            Apply Filter
          </motion.button>
        </motion.div>

        {/* Security Deposits Content */}
        <AnimatePresence mode="wait">
          {activeTab === "securityDeposits" && (
            <motion.div
              key="securityDeposits"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                  Security Deposit Collections
                </h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={fetchSDCollections}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm mt-2 sm:mt-0"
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
                  className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6"
                >
                  {error}
                </motion.div>
              )}

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    label: "Total Security Deposits",
                    value: summary.totalAmount,
                    bg: "blue",
                    symbol: "₹",
                  },
                  {
                    label: "Amount Collected",
                    value: summary.collectedAmount,
                    bg: "green",
                    symbol: "₹",
                  },
                  {
                    label: "Collection Rate",
                    value: summary.collectionRate.toFixed(2),
                    bg: "purple",
                    symbol: "%",
                  },
                  {
                    label: "Completed Collections",
                    value: `${summary.completedCount}/${filteredCollections.length}`,
                    bg: "orange",
                    symbol: "✓",
                  },
                ].map((card) => (
                  <motion.div
                    key={card.label}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className={`bg-${card.bg}-50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <div>
                      <h3
                        className={`text-${card.bg}-800 font-medium text-sm`}
                      >
                        {card.label}
                      </h3>
                      <p
                        className={`text-2xl sm:text-3xl font-bold text-${card.bg}-800 mt-1`}
                      >
                        {card.symbol}
                        {card.value.toLocaleString()}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 bg-${card.bg}-100 rounded-lg mt-2 sm:mt-0 flex items-center justify-center`}
                    >
                      <span className={`text-${card.bg}-600 text-xl`}>
                        {card.symbol}
                      </span>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* SD Collections Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                  <thead className="bg-gray-50">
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
                          className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider"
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
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-900 font-medium">
                          #{collection.id}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <div className="flex flex-col">
                            <div className="text-gray-900 font-medium">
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
                              <div className="text-gray-900">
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
                              <div className="text-gray-900">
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
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          {new Date(collection.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap font-semibold">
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
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 max-w-xs truncate">
                          {collection.note || "-"}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!loading && filteredCollections.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8 text-gray-500 text-base"
                >
                  No security deposit collections found for the selected date range
                </motion.div>
              )}
            </motion.div>
          )}

          {/* DSR Reports Content */}
          {activeTab === "dsrReports" && (
            <motion.div
              key="dsrReports"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                Daily Sales Reports
              </h2>

              {dsrData && Object.keys(dsrData).length > 0 ? (
                <div className="space-y-6">
                  {/* DSR Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      className="bg-gray-50 p-4 rounded-lg shadow-md"
                    >
                      <h3 className="text-gray-800 font-medium mb-3">
                        Report Summary
                      </h3>
                      <div className="space-y-2 text-base">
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
                    </motion.div>

                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="bg-gray-50 p-4 rounded-lg shadow-md flex items-center justify-center"
                    >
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
                        <p className="text-gray-600 text-base mt-1">
                          Achievement Rate
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Detailed Metrics Table */}
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                      <thead className="bg-gray-50">
                        <tr>
                          {["Metric", "Target", "Achieved", "Percentage"].map(
                            (header) => (
                              <th
                                key={header}
                                className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider"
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
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <td className="px-4 sm:px-6 py-3 font-medium text-gray-900">
                                {metric.label}
                              </td>
                              <td className="px-4 sm:px-6 py-3">{target}</td>
                              <td className="px-4 sm:px-6 py-3">{achieved}</td>
                              <td className="px-4 sm:px-6 py-3">
                                <div className="flex items-center">
                                  <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{
                                        width: `${Math.min(percentage, 100)}%`,
                                      }}
                                      transition={{ duration: 0.5 }}
                                      className="bg-red-500 h-2 rounded-full"
                                    />
                                  </div>
                                  <span className="text-gray-600 text-sm">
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
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-6 text-gray-500 text-base"
                >
                  No DSR data available for the selected date range
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default Dashboard;