import { motion } from "framer-motion";
import { metrics } from "../../../../utils/constants";
import { Th } from "./TableComponents";
import PerformanceBar from "./PerformanceBar";

export default function HistoryTable({ historicalData, onEditAchievements }) {
  const calculatePercentage = (target, achieved) => {
    const numTarget = parseFloat(target) || 0;
    const numAchieved = parseFloat(achieved) || 0;
    return numTarget > 0
      ? Math.min(100, Math.round((numAchieved / numTarget) * 100))
      : 0;
  };

  const getStatusBadge = (entry) => {
    const hasTargets = metrics.some(
      (metric) => entry[`${metric.key}_target`] > 0
    );
    const hasAchievements = metrics.some(
      (metric) => entry[`${metric.key}_achieved`] > 0
    );

    // Use the status from the entry if available, otherwise determine from data
    if (entry.status === "completed" || (hasTargets && hasAchievements)) {
      return {
        text: "Completed",
        color: "bg-green-100 text-green-800",
        icon: "✅",
      };
    } else if (
      entry.status === "targets_set" ||
      (hasTargets && !hasAchievements)
    ) {
      return {
        text: "Targets Set",
        color: "bg-blue-100 text-blue-800",
        icon: "🎯",
      };
    } else {
      return {
        text: "Pending",
        color: "bg-gray-100 text-gray-800",
        icon: "⏳",
      };
    }
  };

  const handleEditClick = (entry) => {
    if (entry.status === "targets_set" || (entry.target_flag === 1 && entry.achieve_flag === 0)) {
      onEditAchievements(entry.date);
    }
  };

  if (historicalData.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12">
        <div className="text-gray-400 text-4xl mb-3">📊</div>
        <p className="text-gray-500 text-sm sm:text-lg font-medium">
          No records found
        </p>
        <p className="text-gray-400 text-sm mt-1">
          Start by setting your daily targets
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-2 sm:-mx-0">
      <div className="min-w-full inline-block align-middle">
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                <Th>Date</Th>
                <Th>Status</Th>
                <Th>Remarks</Th>
                {metrics.map((metric) => (
                  <th
                    key={metric.key}
                    className="px-2 sm:px-3 py-3 text-center"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        {metric.label}
                      </span>
                      <div className="flex justify-between w-full mt-1 sm:mt-2 px-1 sm:px-2">
                        <span className="text-xs text-gray-500">T</span>
                        <span className="text-xs text-gray-500">A</span>
                      </div>
                    </div>
                  </th>
                ))}
                <Th className="text-center">Overall</Th>
                <Th className="text-center">Actions</Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
              {historicalData.map((entry, index) => {
                const totalTargets = metrics.reduce(
                  (sum, m) => sum + (Number(entry[`${m.key}_target`]) || 0),
                  0
                );
                const totalAchieved = metrics.reduce(
                  (sum, m) => sum + (Number(entry[`${m.key}_achieved`]) || 0),
                  0
                );
                const overallPercentage = calculatePercentage(
                  totalTargets,
                  totalAchieved
                );
                const status = getStatusBadge(entry);
                const canEditAchievements = entry.status === "targets_set" || (entry.target_flag === 1 && entry.achieve_flag === 0);

                return (
                  <motion.tr
                    key={entry.date || index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Date Column - Day-wise */}
                    <td className="px-2 sm:px-3 py-3 whitespace-nowrap">
                      <div>
                        <span className="font-bold text-gray-800 text-sm sm:text-base block">
                          {entry.displayDate || entry.date}
                        </span>
                        <div className="text-xs text-gray-500">
                          {entry.month} {entry.year}
                        </div>
                      </div>
                    </td>

                    {/* Status Column */}
                    <td className="px-2 sm:px-3 py-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${status.color}`}
                      >
                        <span>{status.icon}</span>
                        <span>{status.text}</span>
                      </span>
                    </td>

                    {/* Remarks Column */}
                    <td className="px-2 sm:px-3 py-3 max-w-[140px] sm:max-w-none">
                      <span className="text-xs sm:text-sm text-gray-600 truncate block">
                        {entry.remarks || "—"}
                      </span>
                    </td>

                    {/* Dynamic Metrics Columns */}
                    {metrics.map((metric) => {
                      const target = entry[`${metric.key}_target`] || 0;
                      const achieved = entry[`${metric.key}_achieved`] || 0;
                      const percentage = calculatePercentage(target, achieved);

                      return (
                        <td
                          key={metric.key}
                          className="px-1 sm:px-2 py-3 text-center"
                        >
                          <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
                            <div className="flex justify-between w-full text-xs px-1">
                              <span className="font-bold text-gray-800 bg-gray-100 px-1 py-0.5 rounded text-xs">
                                {target}
                              </span>
                              <span className="font-bold text-gray-800 bg-gray-100 px-1 py-0.5 rounded text-xs">
                                {achieved}
                              </span>
                            </div>
                            <div className="w-full px-1">
                              <PerformanceBar
                                target={target}
                                achieved={achieved}
                              />
                            </div>
                            <span
                              className={`text-xs font-bold px-1.5 py-0.5 rounded ${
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
                        </td>
                      );
                    })}

                    {/* Overall Column */}
                    <td className="px-2 sm:px-3 py-3 text-center">
                      <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
                        <div className="text-center">
                          <span className="text-sm sm:text-base font-bold text-gray-800">
                            {overallPercentage}%
                          </span>
                          <div className="text-xs text-gray-600 mt-0.5">
                            {totalAchieved} / {totalTargets}
                          </div>
                        </div>
                        <div className="w-16 sm:w-20">
                          <PerformanceBar
                            target={totalTargets}
                            achieved={totalAchieved}
                          />
                        </div>
                        <span
                          className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                            overallPercentage >= 100
                              ? "bg-green-100 text-green-800"
                              : overallPercentage >= 75
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          Overall
                        </span>
                      </div>
                    </td>

                    {/* Actions Column */}
                    <td className="px-2 sm:px-3 py-3 text-center">
                      {canEditAchievements && (
                        <motion.button
                          onClick={() => handleEditClick(entry)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors"
                        >
                          Edit Achievements
                        </motion.button>
                      )}
                      {entry.status === "completed" && (
                        <span className="text-xs text-gray-500">Completed</span>
                      )}
                      {entry.status === "pending" && (
                        <span className="text-xs text-gray-500">Set Targets</span>
                      )}
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}