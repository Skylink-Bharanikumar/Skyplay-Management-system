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

    if (entry.status === "completed" || (hasTargets && hasAchievements)) {
      return {
        text: "Completed",
        color: "bg-green-100 text-green-800 border border-green-200",
        icon: "✅",
      };
    } else if (
      entry.status === "targets_set" ||
      (hasTargets && !hasAchievements)
    ) {
      return {
        text: "Targets Set",
        color: "bg-blue-100 text-blue-800 border border-blue-200",
        icon: "🎯",
      };
    } else {
      return {
        text: "Pending",
        color: "bg-gray-100 text-gray-800 border border-gray-200",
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
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 px-4"
      >
        <div className="bg-white rounded-2xl p-8 shadow-soft border border-white/60 backdrop-blur-sm">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100/80 shadow-soft border border-white/60 mb-4">
            <span className="text-3xl text-gray-400">📊</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            No records found
          </h3>
          <p className="text-gray-500 text-sm">
            Start by setting your daily targets to track your progress
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="overflow-x-auto px-1">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-w-full inline-block align-middle"
      >
        <div className="overflow-hidden rounded-2xl shadow-soft border border-white/20 bg-white/50 backdrop-blur-sm">
          <table className="min-w-full divide-y divide-gray-200/60">
            <thead>
              <tr className="bg-gradient-to-r from-gray-50/80 to-gray-100/60 backdrop-blur-sm border-b border-gray-200/40">
                <Th className="rounded-tl-2xl">Date</Th>
                <Th>Status</Th>
                <Th>Remarks</Th>
                {metrics.map((metric) => (
                  <th
                    key={metric.key}
                    className="px-3 py-4 text-center group"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        {metric.label}
                      </span>
                      <div className="flex justify-between w-full mt-2 px-2">
                        <span className="text-xs text-gray-500 font-medium">T</span>
                        <span className="text-xs text-gray-500 font-medium">A</span>
                      </div>
                    </div>
                  </th>
                ))}
                <Th className="text-center">Overall</Th>
                <Th className="text-center rounded-tr-2xl">Actions</Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200/40 bg-white/30">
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
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50/50 transition-all duration-200 group border-b border-gray-100/30 last:border-b-0"
                  >
                    {/* Date Column */}
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="bg-white rounded-xl p-3 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200">
                        <span className="font-bold text-gray-800 text-sm block">
                          {entry.displayDate || entry.date}
                        </span>
                        <div className="text-xs text-gray-500 mt-1">
                          {entry.month} {entry.year}
                        </div>
                      </div>
                    </td>

                    {/* Status Column */}
                    <td className="px-3 py-4 text-center">
                      <div className="bg-white rounded-xl p-2 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg ${status.color} shadow-xs`}
                        >
                          <span className="text-xs">{status.icon}</span>
                          <span>{status.text}</span>
                        </span>
                      </div>
                    </td>

                    {/* Remarks Column */}
                    <td className="px-3 py-4 max-w-[140px]">
                      <div className="bg-white rounded-xl p-3 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200 h-full">
                        <span className="text-xs text-gray-600 line-clamp-2">
                          {entry.remarks || "—"}
                        </span>
                      </div>
                    </td>

                    {/* Dynamic Metrics Columns */}
                    {metrics.map((metric) => {
                      const target = entry[`${metric.key}_target`] || 0;
                      const achieved = entry[`${metric.key}_achieved`] || 0;
                      const percentage = calculatePercentage(target, achieved);

                      return (
                        <td
                          key={metric.key}
                          className="px-2 py-4 text-center"
                        >
                          <div className="bg-white rounded-xl p-3 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200 h-full flex flex-col">
                            <div className="flex justify-between w-full text-xs px-1 mb-2">
                              <span className="font-bold text-gray-800 bg-gray-50 px-2 py-1 rounded-lg shadow-xs border border-gray-100 min-w-8 text-center">
                                {target}
                              </span>
                              <span className="font-bold text-gray-800 bg-gray-50 px-2 py-1 rounded-lg shadow-xs border border-gray-100 min-w-8 text-center">
                                {achieved}
                              </span>
                            </div>
                            <div className="w-full px-1 mb-2">
                              <PerformanceBar
                                target={target}
                                achieved={achieved}
                              />
                            </div>
                            <span
                              className={`text-xs font-bold px-2 py-1 rounded-lg shadow-xs border ${
                                percentage >= 100
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : percentage >= 75
                                  ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                  : "bg-red-50 text-red-700 border-red-200"
                              }`}
                            >
                              {percentage}%
                            </span>
                          </div>
                        </td>
                      );
                    })}

                    {/* Overall Column */}
                    <td className="px-3 py-4 text-center">
                      <div className="bg-white rounded-xl p-3 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200 h-full flex flex-col items-center justify-center">
                        <div className="text-center mb-2">
                          <span className="text-lg font-bold text-gray-800 bg-gradient-to-br from-blue-50 to-blue-100/50 px-3 py-2 rounded-xl shadow-xs border border-blue-200/30 inline-block min-w-12">
                            {overallPercentage}%
                          </span>
                          <div className="text-xs text-gray-600 mt-2 font-medium">
                            {totalAchieved} / {totalTargets}
                          </div>
                        </div>
                        <div className="w-16 mb-2">
                          <PerformanceBar
                            target={totalTargets}
                            achieved={totalAchieved}
                          />
                        </div>
                        <span
                          className={`text-xs font-bold px-2 py-1.5 rounded-lg shadow-xs border ${
                            overallPercentage >= 100
                              ? "bg-green-50 text-green-700 border-green-200"
                              : overallPercentage >= 75
                              ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                              : "bg-red-50 text-red-700 border-red-200"
                          }`}
                        >
                          Overall
                        </span>
                      </div>
                    </td>

                    {/* Actions Column */}
                    <td className="px-3 py-4 text-center">
                      <div className="bg-white rounded-xl p-2 shadow-soft border border-white/60 group-hover:shadow-soft-hover transition-all duration-200 h-full flex items-center justify-center">
                        {canEditAchievements && (
                          <motion.button
                            onClick={() => handleEditClick(entry)}
                            whileHover={{ scale: 1.05, y: -1 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border border-blue-400/20"
                          >
                            Edit Achievements
                          </motion.button>
                        )}
                        {entry.status === "completed" && (
                          <span className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-2 rounded-xl shadow-xs border border-gray-200">
                            Completed
                          </span>
                        )}
                        {entry.status === "pending" && (
                          <span className="text-xs text-gray-500 font-medium bg-gray-50 px-3 py-2 rounded-xl shadow-xs border border-gray-200">
                            Set Targets
                          </span>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}