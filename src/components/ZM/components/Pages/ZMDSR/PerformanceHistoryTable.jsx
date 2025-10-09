import { motion } from "framer-motion";
import { Th, Td } from "../../TableComponents";
import PerformanceBar from "../../PerformanceBar";
import { calculatePercentage } from "../../../utils/helpers";

export default function PerformanceHistoryTable({
  filteredData,
  metrics,
  itemVariants,
}) {
  const getTargetValue = (entry, metricKey) => {
    const fieldMapping = {
      applications: "applications_target",
      pop: "pop_target",
      esign: "esign_target",
      calls: "calls_target",
      new_live_partners: "new_live_partners_target",
      activations: "activations_target",
      sd_collection: "sd_collection_target",
      new_taluk: "new_taluk_target",
    };
    const targetField = fieldMapping[metricKey];
    return entry[targetField] || 0;
  };

  const getAchievedValue = (entry, metricKey) => {
    const fieldMapping = {
      applications: "applications_achieved",
      pop: "pop_achieved",
      esign: "esign_achieved",
      calls: "calls_achieved",
      new_live_partners: "new_live_partners_achieved",
      activations: "activations_achieved",
      sd_collection: "sd_collection_achieved",
      new_taluk: "new_taluk_achieved",
    };
    const achievedField = fieldMapping[metricKey];
    return entry[achievedField] || 0;
  };

  const debugEntry = (entry) => {
    console.log("Entry structure:", entry);
    metrics.forEach((metric) => {
      const target = getTargetValue(entry, metric.key);
      const achieved = getAchievedValue(entry, metric.key);
      console.log(`${metric.key}: Target=${target}, Achieved=${achieved}`);
    });
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden"
    >
      <div className="px-5 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Performance History</h2>
          <div className="text-sm font-semibold text-gray-600 bg-red-50 px-3 py-1.5 rounded">
            {filteredData.length} records
          </div>
        </div>
      </div>

      {filteredData.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-4xl mb-3">📊</div>
          <p className="text-gray-500 text-base font-medium">
            No records found
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed text-sm">
            <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
              <tr>
                <th className="w-44 px-3 py-3 text-left font-bold text-gray-700 uppercase tracking-wider text-sm">
                  ASM Name
                </th>
                <th className="w-24 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm">
                  Date
                </th>
                {metrics.map((metric) => (
                  <th
                    key={metric.key}
                    className="w-28 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-gray-800 mb-0.5 text-sm">
                        {metric.label}
                      </span>
                      <div className="flex gap-3 text-xs font-semibold text-gray-500">
                        <span>Target</span>
                        <span>Done</span>
                      </div>
                    </div>
                  </th>
                ))}
                <th className="w-32 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredData.map((entry, index) => {
                if (index === 0) debugEntry(entry);

                const totalTargets = metrics.reduce(
                  (sum, metric) =>
                    sum + (Number(getTargetValue(entry, metric.key)) || 0),
                  0
                );
                const totalAchieved = metrics.reduce(
                  (sum, metric) =>
                    sum + (Number(getAchievedValue(entry, metric.key)) || 0),
                  0
                );

                return (
                  <motion.tr
                    key={entry.id || index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className="hover:bg-red-50/50 transition-colors"
                  >
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                          {entry.asmAssigned
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-gray-900 text-sm block truncate">
                            {entry.asmAssigned}
                          </span>
                          <span className="text-xs text-gray-500">
                            ID: {entry.asmId}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-3 whitespace-nowrap text-center">
                      <span className="font-bold text-gray-800 text-sm block">
                        {entry.date}
                      </span>
                      <span className="text-xs text-gray-500">
                        {entry.month} {entry.year}
                      </span>
                    </td>
                    {metrics.map((metric) => {
                      const target = getTargetValue(entry, metric.key);
                      const achieved = getAchievedValue(entry, metric.key);
                      const percentage = calculatePercentage(target, achieved);

                      return (
                        <td key={metric.key} className="px-2 py-3 whitespace-nowrap">
                          <div className="flex justify-center gap-4 text-center">
                            <span className="font-bold text-gray-800 text-sm">
                              {target || 0}
                            </span>
                            <div>
                              <span
                                className={`font-bold text-sm ${
                                  percentage >= 80
                                    ? "text-green-600"
                                    : percentage >= 60
                                    ? "text-yellow-600"
                                    : "text-red-600"
                                }`}
                              >
                                {achieved || 0}
                              </span>
                              <div className="text-xs text-gray-500">
                                {percentage}%
                              </div>
                            </div>
                          </div>
                        </td>
                      );
                    })}
                    <td className="px-2 py-3 whitespace-nowrap">
                      <div className="space-y-1">
                        <PerformanceBar
                          target={totalTargets}
                          achieved={totalAchieved}
                          showPercentage={false}
                          size="sm"
                        />
                        <div className="flex justify-between text-xs font-semibold text-gray-600">
                          <span>
                            {calculatePercentage(totalTargets, totalAchieved)}%
                          </span>
                          <span>
                            {totalAchieved}/{totalTargets}
                          </span>
                        </div>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
