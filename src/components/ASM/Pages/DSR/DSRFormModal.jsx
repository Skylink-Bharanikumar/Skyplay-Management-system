// DSRFormModal.jsx - Enhanced Professional Version
import { motion } from "framer-motion";
import { metrics } from "../../../../utils/constants";
import { Th, Input } from "./TableComponents";
import PerformanceBar from "./PerformanceBar";
import { apiMetricsMap } from "./apiServices";

export default function DSRFormModal({
  isOpen,
  onClose,
  currentFormData,
  lockedTargets,
  isEditingAchievements,
  isLoading,
  error,
  successMessage,
  asmData,
  zmTargetsAvailable,
  zmDataForDate,
  existingEntry,
  handleChange,
  handleSubmit,
  handleApplyTargets,
}) {
  if (!isOpen) return null;

  const calculatePercentage = (target, achieved) => {
    const numTarget = parseFloat(target) || 0;
    const numAchieved = parseFloat(achieved) || 0;
    return numTarget > 0 ? Math.min(100, Math.round((numAchieved / numTarget) * 100)) : 0;
  };

  const getFormStatus = () => {
    if (existingEntry?.isCompleted) {
      return { 
        text: "Completed - View Only", 
        color: "bg-emerald-50 text-emerald-700 border-emerald-200", 
        icon: "✅" 
      };
    } else if (isEditingAchievements) {
      return { 
        text: "Update Achievements", 
        color: "bg-blue-50 text-blue-700 border-blue-200", 
        icon: "📊" 
      };
    } else if (!lockedTargets) {
      return { 
        text: "Step 1: Set Your Targets", 
        color: "bg-amber-50 text-amber-700 border-amber-200", 
        icon: "🎯" 
      };
    } else {
      return { 
        text: "Step 2: Fill Achievements", 
        color: "bg-indigo-50 text-indigo-700 border-indigo-200", 
        icon: "📊" 
      };
    }
  };

  const formStatus = getFormStatus();
  const isViewOnly = existingEntry?.isCompleted;

  // Count filled metrics
  const achievedMetricsCount = metrics.filter(metric => {
    const achieved = currentFormData[`${metric.key}_achieved`];
    return achieved !== "" && achieved !== "0";
  }).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/10 backdrop-blur-md flex items-center justify-center z-50 p-3"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ 
          duration: 0.25, 
          ease: [0.25, 0.1, 0.25, 1], // Custom ease for smoothness
          scale: { type: "spring", stiffness: 300, damping: 25 }
        }}
        className="bg-white rounded-2xl shadow-soft w-full max-w-4xl max-h-[95vh] overflow-hidden border border-gray-100/80 mx-2"
        onClick={(e) => e.stopPropagation()}
        style={{
          boxShadow: `
            0 8px 32px rgba(0, 0, 0, 0.08),
            0 2px 8px rgba(0, 0, 0, 0.04),
            inset 0 1px 0 rgba(255, 255, 255, 0.8)
          `
        }}
      >
        {/* Header - Enhanced with G2 curves */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-gray-50 rounded-t-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center shadow-soft">
              <span className="text-white text-lg">📝</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 tracking-tight">DSR Entry Form</h3>
              <p className="text-gray-500 text-sm mt-0.5">
                {currentFormData.date}
                {existingEntry?.isCompleted && " • Completed - View Only"}
                {isEditingAchievements && " • Editing Achievements"}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1.5 rounded-xl border text-sm font-medium ${formStatus.color} shadow-soft transition-all duration-200`}>
              {formStatus.icon} {formStatus.text.split(": ")[1] || formStatus.text}
            </span>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.02)" }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors border border-transparent hover:border-gray-200"
              type="button"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>
        </div>

        <div className="p-4 overflow-y-auto max-h-[calc(95vh-88px)]">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Date + Remarks - Enhanced */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Date</label>
                <motion.input
                  type="date"
                  name="date"
                  value={currentFormData.date}
                  onChange={handleChange}
                  whileFocus={{ scale: 1.01 }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 bg-white shadow-soft"
                  required
                  disabled={lockedTargets || isViewOnly || isEditingAchievements}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Remarks</label>
                <motion.input
                  type="text"
                  name="remarks"
                  value={currentFormData.remarks}
                  onChange={handleChange}
                  whileFocus={{ scale: 1.01 }}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 bg-white shadow-soft"
                  placeholder="Add notes or comments..."
                  disabled={isViewOnly}
                />
              </div>
            </div>

            {/* ZM Targets Status - Enhanced */}
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-3 rounded-2xl border text-sm transition-all duration-300 ${
                zmTargetsAvailable 
                  ? "bg-emerald-50/80 border-emerald-200 text-emerald-700 shadow-soft" 
                  : "bg-amber-50/80 border-amber-200 text-amber-700 shadow-soft"
              }`}
            >
              <div className="flex items-center">
                <motion.span 
                  className="mr-2 text-lg"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
                >
                  {zmTargetsAvailable ? "✅" : "⚠️"}
                </motion.span>
                <span className="font-medium">
                  {zmTargetsAvailable 
                    ? "ZM targets applied for this date" 
                    : "No ZM targets applied yet"}
                </span>
              </div>
            </motion.div>

            {/* Apply Targets Button */}
            {!lockedTargets && !isViewOnly && !isEditingAchievements && (
              <div className="flex justify-end">
                <motion.button
                  type="button"
                  onClick={handleApplyTargets}
                  disabled={isLoading}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(34, 197, 94, 0.15)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold py-2.5 px-4 rounded-xl text-sm disabled:opacity-50 transition-all duration-200 shadow-soft hover:shadow-lg"
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>Loading Targets...</span>
                    </div>
                  ) : (
                    "Apply ZM Targets"
                  )}
                </motion.button>
              </div>
            )}

            {/* Messages - Enhanced */}
            {successMessage && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-2.5 rounded-2xl text-sm flex items-center shadow-soft"
              >
                <motion.span 
                  className="mr-2 text-lg"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500 }}
                >
                  ✅
                </motion.span>
                {successMessage}
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-rose-50 border border-rose-200 text-rose-700 px-3 py-2.5 rounded-2xl text-sm flex items-center shadow-soft"
              >
                <motion.span 
                  className="mr-2 text-lg"
                  animate={{ x: [0, -2, 2, -2, 2, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  ❌
                </motion.span>
                {error}
              </motion.div>
            )}

            {/* Two-Step Instructions - Enhanced */}
            {!isViewOnly && !isEditingAchievements && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-blue-50/80 border border-blue-200 rounded-2xl p-3 shadow-soft"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-soft">
                    i
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-800 mb-1">Two-Step Process</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li className="flex items-center">
                        <div className="w-5 h-5 bg-blue-100 rounded-md flex items-center justify-center mr-2 text-xs font-bold">1</div>
                        <strong>Set targets</strong> → "Lock Targets"
                      </li>
                      <li className="flex items-center">
                        <div className="w-5 h-5 bg-blue-100 rounded-md flex items-center justify-center mr-2 text-xs font-bold">2</div>
                        <strong>Fill achievements</strong> → "Submit DSR"
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Editing Achievements Instructions */}
            {isEditingAchievements && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="bg-purple-50/80 border border-purple-200 rounded-2xl p-3 shadow-soft"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-xs font-bold shadow-soft">
                    i
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-purple-800 mb-1">Update Achievements</h4>
                    <p className="text-sm text-purple-700">
                      You are updating achievements for existing targets. Fill in your actual achievements and submit.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Enhanced Metrics Table with Neomorphic Elements */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="overflow-x-auto -mx-1"
            >
              <div className="min-w-full inline-block align-middle">
                <div className="overflow-hidden rounded-2xl border border-gray-200/60 bg-white shadow-soft">
                  <table className="min-w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-gradient-to-r from-slate-50 to-gray-50/80">
                        <Th className="py-3 rounded-tl-2xl">Metric</Th>
                        <Th className="py-3 text-center">ZM Target</Th>
                        <Th className="py-3 text-center">Your Target</Th>
                        <Th className="py-3 text-center">Achieved</Th>
                        <Th className="py-3 text-center rounded-tr-2xl">Progress</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200/60">
                      {metrics.map((metric, index) => {
                        const target = currentFormData[`${metric.key}_target`];
                        const achieved = currentFormData[`${metric.key}_achieved`];
                        const apiKey = apiMetricsMap[metric.key];
                        
                        const zmTarget = zmDataForDate ? zmDataForDate[`${apiKey}_target`] : null;
                        const percentage = calculatePercentage(target, achieved);

                        return (
                          <motion.tr 
                            key={metric.key}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + index * 0.03 }}
                            className="hover:bg-gray-50/50 transition-colors duration-200"
                          >
                            <td className="px-3 py-3 whitespace-nowrap">
                              <div className="flex items-center">
                                <span className="mr-2 text-lg">{metric.icon}</span>
                                <span className="font-medium text-gray-700">
                                  {metric.label}
                                </span>
                              </div>
                            </td>
                            <td className="px-3 py-3 text-center">
                              <motion.span
                                className={`font-semibold px-2 py-1 rounded-lg inline-block ${
                                  zmTarget !== undefined && zmTarget !== null && zmTarget !== 0
                                    ? "bg-emerald-100 text-emerald-700 shadow-soft" 
                                    : "bg-gray-100 text-gray-500"
                                }`}
                                whileHover={{ scale: 1.05 }}
                              >
                                {zmTarget !== undefined && zmTarget !== null && zmTarget !== 0 
                                  ? zmTarget 
                                  : "N/A"}
                              </motion.span>
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                type="number"
                                name={`${metric.key}_target`}
                                value={target}
                                onChange={handleChange}
                                disabled={lockedTargets || isViewOnly || isEditingAchievements}
                                placeholder="0"
                                className={`text-sm px-3 py-2 h-10 rounded-xl border border-gray-200 transition-all duration-200 ${
                                  lockedTargets || isViewOnly || isEditingAchievements 
                                    ? "bg-gray-100/50 cursor-not-allowed text-gray-500" 
                                    : "bg-white hover:border-gray-300 focus:border-red-400 focus:ring-2 focus:ring-red-500/20 shadow-soft"
                                }`}
                              />
                            </td>
                            <td className="px-3 py-3">
                              <Input
                                type="number"
                                name={`${metric.key}_achieved`}
                                value={achieved}
                                onChange={handleChange}
                                disabled={(!lockedTargets && !isEditingAchievements) || isViewOnly}
                                placeholder="0"
                                className={`text-sm px-3 py-2 h-10 rounded-xl border border-gray-200 transition-all duration-200 ${
                                  (!lockedTargets && !isEditingAchievements) || isViewOnly
                                    ? "bg-gray-100/50 cursor-not-allowed text-gray-500" 
                                    : "bg-white hover:border-gray-300 focus:border-red-400 focus:ring-2 focus:ring-red-500/20 shadow-soft"
                                }`}
                              />
                            </td>
                            <td className="px-3 py-3">
                              {target && achieved && (
                                <div className="flex items-center justify-center space-x-2">
                                  <div className="w-16">
                                    <PerformanceBar target={parseFloat(target)} achieved={parseFloat(achieved)} />
                                  </div>
                                  <motion.span
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    className={`font-semibold px-2 py-1 rounded-lg text-xs ${
                                      percentage >= 100
                                        ? "bg-emerald-100 text-emerald-700 shadow-soft"
                                        : percentage >= 75
                                        ? "bg-amber-100 text-amber-700 shadow-soft"
                                        : "bg-rose-100 text-rose-700 shadow-soft"
                                    }`}
                                  >
                                    {percentage}%
                                  </motion.span>
                                </div>
                              )}
                            </td>
                          </motion.tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* Form Actions - Enhanced */}
            {!isViewOnly && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex justify-between items-center pt-4 border-t border-gray-200/60 gap-3"
              >
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 font-medium">
                    Filled: {achievedMetricsCount}/{metrics.length}
                  </span>
                  {(lockedTargets || isEditingAchievements) && (
                    <motion.span 
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      className="px-3 py-1.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border border-emerald-200 shadow-soft"
                    >
                      Targets Locked 🔒
                    </motion.span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 8px 25px rgba(239, 68, 68, 0.15)"
                  }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-red-500 to-rose-600 text-white font-semibold py-3 px-6 rounded-xl text-sm disabled:opacity-50 transition-all duration-200 shadow-soft hover:shadow-lg relative overflow-hidden"
                >
                  {isLoading && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-700"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  <span className="relative z-10">
                    {isLoading 
                      ? "Submitting..." 
                      : isEditingAchievements 
                        ? "Update Achievements" 
                        : lockedTargets 
                          ? "Submit DSR" 
                          : "Lock Targets"}
                  </span>
                </motion.button>
              </motion.div>
            )}

            {/* View Only Message */}
            {isViewOnly && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-6 border-t border-gray-200/60"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-soft">
                  <span className="text-2xl">👁️</span>
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  This DSR has been completed and is view-only.
                </p>
              </motion.div>
            )}
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}