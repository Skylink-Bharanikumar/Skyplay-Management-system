import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Sample metrics data (since the original imports from "../../utils/constants")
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
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    const filteredPartners = partners.filter((partner) => {
      const partnerDate =
        partner.joinDate || new Date().toISOString().split("T")[0];
      return partnerDate >= dateRange.start && partnerDate <= dateRange.end;
    });

    const securityDepositData = filteredPartners.map((partner) => ({
      ...partner,
      securityDeposits: partner.amount || 0,
      collected: calculateCollectedAmount(partner),
      date: partner.joinDate || new Date().toISOString().split("T")[0],
    }));

    setFilteredData(securityDepositData);
  }, [dateRange, partners]);

  const calculateCollectedAmount = (partner) => {
    if (partner.status === "active") {
      return partner.amount || 0;
    } else {
      return Math.floor((partner.amount || 0) * 0.5);
    }
  };

  const totalSecurityDeposits = filteredData.reduce(
    (sum, partner) => sum + partner.securityDeposits,
    0
  );
  const totalCollected = filteredData.reduce(
    (sum, partner) => sum + partner.collected,
    0
  );
  const collectionRate =
    totalSecurityDeposits > 0
      ? (totalCollected / totalSecurityDeposits) * 100
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className=" bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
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
            <span className="text-transparent bg-clip-text bg-gradient-to-r  from-red-500 to-red-500 relative">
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
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                Security Deposit Collections
              </h2>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                {[
                  {
                    label: "Total Security Deposits",
                    value: totalSecurityDeposits,
                    bg: "gray",
                    symbol: "₹",
                  },
                  {
                    label: "Amount Collected",
                    value: totalCollected,
                    bg: "gray",
                    symbol: "₹",
                  },
                  {
                    label: "Collection Rate",
                    value: collectionRate.toFixed(2),
                    bg: "gray",
                    symbol: "%",
                  },
                ].map((card) => (
                  <motion.div
                    key={card.label}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className={`bg-${card.bg}-50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <div>
                      <h3
                        className={`text-${card.bg}-800 font-medium text-base`}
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

              {/* Partners Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                  <thead className="bg-gray-50">
                    <tr>
                      {[
                        "Partner",
                        "Category",
                        "Status",
                        "Security Deposit",
                        "Collected",
                        "Balance",
                        "Collection Status",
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
                    {filteredData.map((partner) => (
                      <motion.tr
                        key={partner.uniqueId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <div className="flex flex-col">
                            <div className="text-gray-900 font-medium text-base">
                              {partner.name}
                            </div>
                            <div className="text-gray-500 text-xs sm:text-sm">
                              ID: {partner.id}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              partner.category === "primary"
                                ? "bg-red-100 text-red-800"
                                : partner.category === "secondary"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {partner.category === "primary" && "🏆"}
                            {partner.category === "secondary" && "🥈"}
                            {partner.category === "trial" && "🎯"}
                            {partner.category?.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              partner.status === "active"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {partner.status === "active"
                              ? "ACTIVE"
                              : "INACTIVE"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          ₹{partner.securityDeposits.toLocaleString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          ₹{partner.collected.toLocaleString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          ₹
                          {(
                            partner.securityDeposits - partner.collected
                          ).toLocaleString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 inline-flex text-xs sm:text-sm leading-5 font-semibold rounded-full ${
                              partner.collected >= partner.securityDeposits
                                ? "bg-emerald-100 text-emerald-800"
                                : partner.collected > 0
                                ? "bg-amber-100 text-amber-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {partner.collected >= partner.securityDeposits
                              ? "Completed"
                              : partner.collected > 0
                              ? "Partial"
                              : "Pending"}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredData.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8 text-gray-500 text-base"
                >
                  No security deposit data available for the selected date range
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
