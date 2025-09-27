import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { metrics } from "../utils/constants";
import PerformanceBar from "./PerformanceBar";
import axios from "axios";

// API function to fetch ASM report
const fetchAsmReport = async () => {
  try {
    const token = sessionStorage.getItem("token");

    const response = await axios.get("/api/dsr", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.data) {
      return response.data; // returns { asmName, date, metrics }
    } else {
      throw new Error("No data found");
    }
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to fetch ASM report");
  }
};

export default function DSRFormContent({
  dsrData,
  setDsrData,
  setTeamPerformance,
}) {
  const [formData, setFormData] = useState(
    dsrData && Object.keys(dsrData).length > 0
      ? dsrData
      : {
          date: new Date().toISOString().split("T")[0],
          remarks: "",
          ...Object.fromEntries(
            metrics.flatMap((m) => [
              [`${m.key}_target`, ""],
              [`${m.key}_achieved`, ""],
            ])
          ),
        }
  );

  const [lockedTargets, setLockedTargets] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [asmData, setAsmData] = useState(null);
  const [error, setError] = useState(null);

  // Fetch ASM data when component mounts or date range changes
  useEffect(() => {
    const loadAsmData = async () => {
      if (fromDate && toDate) {
        setIsLoading(true);
        setError(null);
        try {
          const data = await fetchAsmReport();
          setAsmData(data);
          
          // Auto-populate targets from API if available and targets aren't locked
          if (!lockedTargets && data.metrics) {
            const updatedFormData = { ...formData };
            metrics.forEach(metric => {
              const apiTarget = data.metrics[metric.key];
              if (apiTarget !== undefined && apiTarget !== null) {
                updatedFormData[`${metric.key}_target`] = apiTarget.toString();
              }
            });
            setFormData(updatedFormData);
          }
        } catch (err) {
          setError("Failed to load targets from zonal manager");
          console.error("Error loading ASM data:", err);
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadAsmData();
  }, [fromDate, toDate, lockedTargets]);

  // Sync + Calculate team performance
  useEffect(() => {
    setDsrData(formData);
    const totalTargets = metrics.reduce(
      (sum, m) => sum + (Number(formData[`${m.key}_target`]) || 0),
      0
    );
    const totalAchieved = metrics.reduce(
      (sum, m) => sum + (Number(formData[`${m.key}_achieved`]) || 0),
      0
    );
    const overallPercentage =
      totalTargets > 0
        ? Math.min(100, Math.round((totalAchieved / totalTargets) * 100))
        : 0;
    setTeamPerformance(overallPercentage);
  }, [formData, setDsrData, setTeamPerformance]);

  // Summary numbers
  const totalTargets = metrics.reduce(
    (sum, m) => sum + (Number(formData[`${m.key}_target`]) || 0),
    0
  );
  const totalAchieved = metrics.reduce(
    (sum, m) => sum + (Number(formData[`${m.key}_achieved`]) || 0),
    0
  );
  const totalCompleted = metrics.filter(
    (m) =>
      Number(formData[`${m.key}_target`]) &&
      Number(formData[`${m.key}_achieved`]) >=
        Number(formData[`${m.key}_target`])
  ).length;

  const overallPercentage =
    totalTargets > 0
      ? Math.min(100, Math.round((totalAchieved / totalTargets) * 100))
      : 0;

  // Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (lockedTargets && name.endsWith("_target")) return;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!lockedTargets) {
      setLockedTargets(true);
    } else {
      alert("✅ DSR submitted successfully!");
    }
  };

  const handleResetForm = () => {
    if (window.confirm("Are you sure you want to reset all fields?")) {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        remarks: "",
        ...Object.fromEntries(
          metrics.flatMap((m) => [
            [`${m.key}_target`, ""],
            [`${m.key}_achieved`, ""],
          ])
        ),
      });
      setLockedTargets(false);
      setAsmData(null);
    }
  };

  const handleDownloadCSV = () => {
    const rows = [
      ["Metric", "Target", "Achieved", "Target Set By Zonal Manager"],
      ...metrics.map((m) => [
        m.label,
        formData[`${m.key}_target`] || 0,
        formData[`${m.key}_achieved`] || 0,
        asmData?.metrics?.[m.key] || "N/A",
      ]),
    ];
    const csvContent =
      "data:text/csv;charset=utf-8," +
      rows.map((row) => row.join(",")).join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `dsr_report_${formData.date}.csv`;
    link.click();
  };

  const handleApplyTargets = async () => {
    if (!fromDate || !toDate) {
      alert("Please select both From and To dates first");
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAsmReport();
      setAsmData(data);
      
      // Populate targets from API
      const updatedFormData = { ...formData };
      metrics.forEach(metric => {
        const apiTarget = data.metrics[metric.key];
        if (apiTarget !== undefined && apiTarget !== null) {
          updatedFormData[`${metric.key}_target`] = apiTarget.toString();
        }
      });
      setFormData(updatedFormData);
      
      alert("Targets applied successfully from zonal manager!");
    } catch (err) {
      setError("Failed to load targets from zonal manager");
      console.error("Error applying targets:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4
      }
    }
  };

  return (
    <motion.div 
      className="p-6 space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Date Range Filter */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100 w-full max-w-full mx-auto"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="w-full sm:w-auto">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">📅 Date Filter</h2>
            <p className="text-sm text-gray-600">View records for specific date ranges</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {/* From Date */}
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full sm:w-40 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              />
            </div>

            {/* To Date */}
            <div className="w-full sm:w-auto">
              <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full sm:w-40 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Apply Targets Button */}
            <div className="w-full sm:w-auto flex items-end">
              <motion.button
                type="button"
                onClick={handleApplyTargets}
                disabled={isLoading || !fromDate || !toDate}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-2 px-4 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Loading..." : "Apply Zonal Targets"}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
          >
            <p className="text-red-700 text-sm">{error}</p>
          </motion.div>
        )}

        {/* ASM Data Info */}
        {asmData && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
          >
            <p className="text-green-700 text-sm">
              ✅ Targets loaded from Zonal Manager: <strong>{asmData.asmName}</strong> 
              {asmData.date && ` for ${new Date(asmData.date).toLocaleDateString()}`}
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Summary */}
      <motion.div 
        variants={cardVariants}
        className="bg-gradient-to-r from-red-50 to-indigo-50 rounded-xl shadow-lg p-6 border border-gray-100 sticky top-16 z-10"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <div>
            <motion.h1 
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Daily Sales{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
                Report
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                />
              </span>
            </motion.h1>
            <p className="text-gray-600">
              Track and submit your daily performance for {formData.date}
              {asmData && ` | Targets set by: ${asmData.asmName}`}
            </p>
          </div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 md:mt-0"
          >
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              lockedTargets 
                ? "bg-red-100 text-red-800" 
                : "bg-yellow-100 text-yellow-800"
            }`}>
              {lockedTargets ? "Targets Locked 🔒" : "Editing Targets ✏️"}
            </span>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Targets Set by Zonal Manager"
              value={totalTargets}
              color="red"
              icon="🎯"
              subLabel={asmData ? `By: ${asmData.asmName}` : "Not loaded"}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Total Achieved"
              value={totalAchieved}
              color="red"
              icon="✅"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Metrics Completed"
              value={`${totalCompleted}/${metrics.length}`}
              color="purple"
              icon="📈"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Overall Progress"
              value={`${overallPercentage}%`}
              color="amber"
              icon="🚀"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Form */}
      <motion.div 
        variants={cardVariants}
        className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 md:mb-0">📝 DSR Entry Form</h2>
          <div className="flex gap-3">
            <motion.button
              onClick={handleResetForm}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium"
            >
              Reset Form
            </motion.button>
          </div>
        </div>

        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Date + remarks */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Report Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                required
                disabled={lockedTargets}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Remarks & Notes
              </label>
              <input
                type="text"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                placeholder="Add notes or comments..."
              />
            </div>
          </motion.div>

          {/* Metrics Table */}
          <motion.div variants={itemVariants} className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <Th>Metric</Th>
                  <Th className="text-center">Target Set by ZM</Th>
                  <Th className="text-center">Your Target</Th>
                  <Th className="text-center">Achieved</Th>
                  <Th className="text-center">Progress</Th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence>
                  {metrics.map((metric, index) => {
                    const target = formData[`${metric.key}_target`];
                    const achieved = formData[`${metric.key}_achieved`];
                    const zmTarget = asmData?.metrics?.[metric.key];
                    const percentage = calculatePercentage(target, achieved);

                    return (
                      <motion.tr
                        key={metric.key}
                        className="hover:bg-gray-50 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <span className="mr-3 text-xl">{metric.icon}</span>
                            <div>
                              <span className="text-sm font-medium text-gray-700 block">
                                {metric.label}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className={`font-medium ${
                            zmTarget !== undefined ? 'text-green-600' : 'text-gray-400'
                          }`}>
                            {zmTarget !== undefined ? zmTarget : 'N/A'}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <Input
                            type="number"
                            name={`${metric.key}_target`}
                            value={target}
                            onChange={handleChange}
                            disabled={lockedTargets}
                            placeholder={zmTarget !== undefined ? zmTarget.toString() : "0"}
                          />
                        </td>
                        <td className="px-4 py-4">
                          <Input
                            type="number"
                            name={`${metric.key}_achieved`}
                            value={achieved}
                            onChange={handleChange}
                            disabled={!lockedTargets}
                          />
                        </td>
                        <td className="px-4 py-4">
                          {target && achieved && (
                            <div className="flex items-center justify-center space-x-3">
                              <div className="w-24">
                                <PerformanceBar
                                  target={target}
                                  achieved={achieved}
                                />
                              </div>
                              <span className={`text-sm font-medium ${
                                percentage >= 100 ? 'text-red-600' : 
                                percentage >= 75 ? 'text-yellow-600' : 'text-red-600'
                              }`}>
                                {percentage}%
                              </span>
                            </div>
                          )}
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </motion.div>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4"
          >
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full md:w-auto bg-gradient-to-r from-red-400 to-red-500 hover:from-red-600 hover:to-red-700 text-white font-medium py-3 px-8 rounded-lg shadow-lg transition-all focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              {lockedTargets ? "Submit DSR" : "Lock Targets"}
            </motion.button>
            <motion.button
              type="button"
              onClick={handleDownloadCSV}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full md:w-auto bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-medium py-3 px-8 rounded-lg shadow transition-all border border-gray-300"
            >
              📥 Download CSV
            </motion.button>
          </motion.div>
        </form>
      </motion.div>
    </motion.div>
  );
}

// --- UI helpers ---
function SummaryCard({ label, value, color, icon, subLabel }) {
  const colorClasses = {
    red: "from-red-50 to-red-100 border-red-200",
    purple: "from-red-50 to-red-100 border-red-200",
    amber: "from-red-50 to-red-100 border-red-200"
  };

  return (
    <motion.div 
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`bg-gradient-to-br ${colorClasses[color]} border rounded-xl p-4 shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{label}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
          {subLabel && <p className="text-xs text-gray-500 mt-1">{subLabel}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </motion.div>
  );
}

function Th({ children, className = "" }) {
  return (
    <th
      className={`px-4 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

function Input({ type, name, value, onChange, disabled, placeholder }) {
  return (
    <motion.input
      whileFocus={{ scale: 1.02 }}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      min="0"
      disabled={disabled}
      placeholder={placeholder || "0"}
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-center focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
    />
  );
}

// --- Utility ---
function calculatePercentage(target, achieved) {
  if (!target || !achieved || target === 0) return 0;
  return Math.min(100, Math.round((achieved / target) * 100));
}