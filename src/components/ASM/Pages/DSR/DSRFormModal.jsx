// DSRFormModal.jsx - Updated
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
        color: "bg-green-100 text-green-800", 
        icon: "✅" 
      };
    } else if (isEditingAchievements) {
      return { 
        text: "Update Achievements", 
        color: "bg-blue-100 text-blue-800", 
        icon: "📊" 
      };
    } else if (!lockedTargets) {
      return { 
        text: "Step 1: Set Your Targets", 
        color: "bg-yellow-100 text-yellow-800", 
        icon: "🎯" 
      };
    } else {
      return { 
        text: "Step 2: Fill Achievements", 
        color: "bg-blue-100 text-blue-800", 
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
      className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden border border-gray-200 mx-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Compact */}
        <div className="flex items-center justify-between p-3 border-b border-gray-200 bg-gradient-to-r from-red-50 to-indigo-50">
          <div>
            <h3 className="text-base font-bold text-gray-800">📝 DSR Entry Form</h3>
            <p className="text-gray-600 text-xs mt-0.5">
              {currentFormData.date}
              {existingEntry?.isCompleted && " (Completed - View Only)"}
              {isEditingAchievements && " (Editing Achievements)"}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${formStatus.color}`}>
              {formStatus.icon} {formStatus.text.split(": ")[1] || formStatus.text}
            </span>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              type="button"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-3 overflow-y-auto max-h-[calc(95vh-80px)]">
          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* Date + Remarks - Compact */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Report Date</label>
                <input
                  type="date"
                  name="date"
                  value={currentFormData.date}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:ring-1 focus:ring-red-500 focus:border-transparent"
                  required
                  disabled={lockedTargets || isViewOnly || isEditingAchievements}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Remarks</label>
                <input
                  type="text"
                  name="remarks"
                  value={currentFormData.remarks}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded px-2 py-1.5 text-xs focus:ring-1 focus:ring-red-500 focus:border-transparent"
                  placeholder="Add notes..."
                  disabled={isViewOnly}
                />
              </div>
            </div>

            {/* ZM Targets Status - Compact */}
            <div className={`p-2 rounded border text-xs ${
              zmTargetsAvailable 
                ? "bg-green-50 border-green-200 text-green-700" 
                : "bg-yellow-50 border-yellow-200 text-yellow-700"
            }`}>
              <div className="flex items-center">
                <span className="mr-1">{zmTargetsAvailable ? "✅" : "⚠️"}</span>
                <span>
                  {zmTargetsAvailable 
                    ? "ZM targets applied for this date" 
                    : "No ZM targets applied yet"}
                </span>
              </div>
            </div>

            {/* Apply Targets Button */}
            {!lockedTargets && !isViewOnly && !isEditingAchievements && (
              <div className="flex justify-end">
                <motion.button
                  type="button"
                  onClick={handleApplyTargets}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white font-medium py-1.5 px-3 rounded text-xs disabled:opacity-50 hover:shadow-lg transition-shadow"
                >
                  {isLoading ? "Loading..." : "Apply ZM Targets"}
                </motion.button>
              </div>
            )}

            {/* Messages - Compact */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-2 py-1.5 rounded text-xs flex items-center">
                <span className="mr-1">✅</span>
                {successMessage}
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-2 py-1.5 rounded text-xs flex items-center">
                <span className="mr-1">❌</span>
                {error}
              </div>
            )}

            {/* Two-Step Instructions - Compact */}
            {!isViewOnly && !isEditingAchievements && (
              <div className="bg-blue-50 border border-blue-200 rounded p-2">
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    i
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-blue-800 mb-0.5">Two-Step Process</h4>
                    <ul className="text-xs text-blue-700 space-y-0.5">
                      <li>• <strong>Step 1:</strong> Set targets → "Lock Targets"</li>
                      <li>• <strong>Step 2:</strong> Fill achievements → "Submit DSR"</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Editing Achievements Instructions */}
            {isEditingAchievements && (
              <div className="bg-purple-50 border border-purple-200 rounded p-2">
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0 w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                    i
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-purple-800 mb-0.5">Update Achievements</h4>
                    <p className="text-xs text-purple-700">
                      You are updating achievements for existing targets. Fill in your actual achievements and submit.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Compact Metrics Table */}
            <div className="overflow-x-auto -mx-1">
              <div className="min-w-full inline-block align-middle">
                <div className="overflow-hidden">
                  <table className="min-w-full border-collapse text-xs">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <Th className="py-1.5">Metric</Th>
                        <Th className="py-1.5 text-center">ZM</Th>
                        <Th className="py-1.5 text-center">Target</Th>
                        <Th className="py-1.5 text-center">Done</Th>
                        <Th className="py-1.5 text-center">Progress</Th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {metrics.map((metric) => {
                        const target = currentFormData[`${metric.key}_target`];
                        const achieved = currentFormData[`${metric.key}_achieved`];
                        const apiKey = apiMetricsMap[metric.key];
                        
                        // Get ZM target from zmDataForDate (only if Apply ZM Targets was clicked)
                        const zmTarget = zmDataForDate ? zmDataForDate[`${apiKey}_target`] : null;
                        const percentage = calculatePercentage(target, achieved);

                        return (
                          <tr key={metric.key} className="hover:bg-gray-50">
                            <td className="px-1.5 py-2 whitespace-nowrap">
                              <div className="flex items-center">
                                <span className="mr-1 text-base">{metric.icon}</span>
                                <span className="font-medium text-gray-700 truncate max-w-[80px]">
                                  {metric.label}
                                </span>
                              </div>
                            </td>
                            <td className="px-1.5 py-2 text-center">
                              <span
                                className={`font-medium ${
                                  zmTarget !== undefined && zmTarget !== null && zmTarget !== 0
                                    ? "text-green-600" 
                                    : "text-gray-400"
                                }`}
                              >
                                {zmTarget !== undefined && zmTarget !== null && zmTarget !== 0 
                                  ? zmTarget 
                                  : "N/A"}
                              </span>
                            </td>
                            <td className="px-1.5 py-2">
                              <Input
                                type="number"
                                name={`${metric.key}_target`}
                                value={target}
                                onChange={handleChange}
                                disabled={lockedTargets || isViewOnly || isEditingAchievements}
                                placeholder="0"
                                className={`text-xs px-1.5 py-1 h-8 ${
                                  lockedTargets || isViewOnly || isEditingAchievements ? "bg-gray-100 cursor-not-allowed" : ""
                                }`}
                              />
                            </td>
                            <td className="px-1.5 py-2">
                              <Input
                                type="number"
                                name={`${metric.key}_achieved`}
                                value={achieved}
                                onChange={handleChange}
                                disabled={(!lockedTargets && !isEditingAchievements) || isViewOnly}
                                placeholder="0"
                                className={`text-xs px-1.5 py-1 h-8 ${
                                  (!lockedTargets && !isEditingAchievements) || isViewOnly ? "bg-gray-100 cursor-not-allowed" : ""
                                }`}
                              />
                            </td>
                            <td className="px-1.5 py-2">
                              {target && achieved && (
                                <div className="flex items-center justify-center space-x-1">
                                  <div className="w-12">
                                    <PerformanceBar target={parseFloat(target)} achieved={parseFloat(achieved)} />
                                  </div>
                                  <span
                                    className={`font-medium px-1 py-0.5 rounded text-xs ${
                                      percentage >= 100
                                        ? "bg-green-100 text-green-800"
                                        : percentage >= 75
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                    }`}
                                  >
                                    {percentage}%
                                  </span>
                                </div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Form Actions - Compact */}
            {!isViewOnly && (
              <div className="flex justify-between items-center pt-2 border-t gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-600">
                    Filled: {achievedMetricsCount}/{metrics.length}
                  </span>
                  {(lockedTargets || isEditingAchievements) && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Targets Locked 🔒
                    </span>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isLoading}
                  className="bg-gradient-to-r from-red-500 to-red-600 text-white font-medium py-2 px-4 rounded text-xs disabled:opacity-50 hover:shadow-lg transition-shadow"
                >
                  {isLoading 
                    ? "Submitting..." 
                    : isEditingAchievements 
                      ? "Update Achievements" 
                      : lockedTargets 
                        ? "Submit DSR" 
                        : "Lock Targets"}
                </motion.button>
              </div>
            )}

            {/* View Only Message */}
            {isViewOnly && (
              <div className="text-center py-4 border-t">
                <p className="text-sm text-gray-600">
                  This DSR has been completed and is view-only.
                </p>
              </div>
            )}
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}