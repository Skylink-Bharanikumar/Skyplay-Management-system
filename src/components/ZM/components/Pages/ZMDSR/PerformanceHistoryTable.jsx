import { motion } from "framer-motion";
import { Th, Td } from "../../TableComponents";
import PerformanceBar from "../../PerformanceBar";
import { calculatePercentage } from "../../../utils/helpers";

export default function PerformanceHistoryTable({
  filteredData,
  metrics,
  itemVariants,
  showAchievementData = false,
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

  const hasZMTargets = (entry) => {
    return entry.zm_applications_target !== undefined && 
           entry.zm_applications_target !== null;
  };

  const getZMTargetValue = (entry, metricKey) => {
    const zmFieldMapping = {
      applications: "zm_applications_target",
      pop: "zm_pop_target",
      esign: "zm_esign_target",
      calls: "zm_calls_target",
      new_live_partners: "zm_new_live_partners_target",
      activations: "zm_activations_target",
      sd_collection: "zm_sd_collection_target",
      new_taluk: "zm_new_taluk_target",
    };
    const zmTargetField = zmFieldMapping[metricKey];
    return entry[zmTargetField] || null;
  };

  const getPerformanceColor = (percentage) => {
    if (percentage >= 80) return "text-green-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getPerformanceBgColor = (percentage) => {
    if (percentage >= 80) return "bg-green-100 text-green-800";
    if (percentage >= 60) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  const getDataSourceBadge = (entry) => {
    if (!entry.dataSource) return null;
    
    const badgeConfig = {
      'merged': { label: 'Profile + Achievements', color: 'bg-purple-100 text-purple-800' },
      'profile_api': { label: 'Current Profile', color: 'bg-orange-100 text-orange-800' },
      'achievement_api': { label: 'Live Data', color: 'bg-blue-100 text-blue-800' },
      'historical': { label: 'Historical', color: 'bg-gray-100 text-gray-800' }
    };

    const config = badgeConfig[entry.dataSource];
    if (!config) return null;

    return (
      <span className={`text-xs ${config.color} px-1.5 py-0.5 rounded`}>
        {config.label}
      </span>
    );
  };

  const getRowBackground = (entry) => {
    if (entry.hasLiveData) return 'bg-green-50/30';
    if (entry.dataSource === 'profile_api') return 'bg-orange-50/30';
    if (entry.dataSource === 'merged') return 'bg-purple-50/30';
    return '';
  };

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden"
    >
      <div className="px-5 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Performance History</h2>
            <p className="text-sm text-gray-600 mt-1">
              {showAchievementData ? "Includes live ASM achievement data" : "Target assignments only"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {showAchievementData && (
              <div className="flex items-center gap-2 text-xs">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                  <span className="text-gray-600">Live Data</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-1"></div>
                  <span className="text-gray-600">ZM Targets</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-1"></div>
                  <span className="text-gray-600">Profile Data</span>
                </div>
              </div>
            )}
            <div className="text-sm font-semibold text-gray-600 bg-red-50 px-3 py-1.5 rounded">
              {filteredData.length} records
            </div>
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
            Try adjusting your filters or date range
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-fixed text-sm">
            <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
              <tr>
                <th className="w-48 px-3 py-3 text-left font-bold text-gray-700 uppercase tracking-wider text-sm">
                  ASM & Data Source
                </th>
                <th className="w-24 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm">
                  Date
                </th>
                {metrics.map((metric) => (
                  <th
                    key={metric.key}
                    className="w-32 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm"
                  >
                    <div className="flex flex-col items-center">
                      <span className="text-gray-800 mb-0.5 text-sm">
                        {metric.label}
                      </span>
                      <div className="flex gap-4 text-xs font-semibold text-gray-500">
                        <span>Target</span>
                        <span>Achieved</span>
                        {showAchievementData && <span>ZM Target</span>}
                      </div>
                    </div>
                  </th>
                ))}
                <th className="w-40 px-2 py-3 text-center font-bold text-gray-700 uppercase tracking-wider text-sm">
                  Overall Progress
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {filteredData.map((entry, index) => {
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
                const totalZMTargets = metrics.reduce(
                  (sum, metric) =>
                    sum + (Number(getZMTargetValue(entry, metric.key)) || 0),
                  0
                );

                const hasActualAchievement = metrics.some(
                  metric => getAchievedValue(entry, metric.key) > 0
                );
                const hasZMTarget = hasZMTargets(entry);
                const hasLiveData = entry.hasLiveData || entry.dataSource === 'achievement_api' || entry.dataSource === 'merged';
                const isCurrentProfile = entry.dataSource === 'profile_api';
                const isMergedData = entry.dataSource === 'merged';

                return (
                  <motion.tr
                    key={entry.id || index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.02 }}
                    className={`hover:bg-red-50/50 transition-colors ${getRowBackground(entry)}`}
                  >
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 bg-gradient-to-r rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0 ${
                          hasActualAchievement 
                            ? 'from-green-500 to-green-600' 
                            : isCurrentProfile
                            ? 'from-orange-500 to-orange-600'
                            : isMergedData
                            ? 'from-purple-500 to-purple-600'
                            : 'from-red-500 to-red-600'
                        }`}>
                          {entry.asmAssigned
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("") || "ASM"}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="font-semibold text-gray-900 text-sm block truncate">
                            {entry.asmAssigned || `ASM ${entry.asmId}`}
                          </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {hasActualAchievement && (
                              <span className="text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded">
                                Achieved
                              </span>
                            )}
                            {hasZMTarget && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">
                                ZM Target
                              </span>
                            )}
                            {hasLiveData && (
                              <span className="text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded">
                                Live
                              </span>
                            )}
                            {getDataSourceBadge(entry)}
                          </div>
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
                      {isCurrentProfile && (
                        <span className="text-xs text-orange-600 font-medium block mt-1">
                          Current
                        </span>
                      )}
                    </td>
                    {metrics.map((metric) => {
                      const target = getTargetValue(entry, metric.key);
                      const achieved = getAchievedValue(entry, metric.key);
                      const zmTarget = getZMTargetValue(entry, metric.key);
                      const percentage = calculatePercentage(target, achieved);
                      const hasAchievement = achieved > 0;
                      const hasZMTargetForMetric = zmTarget !== null && zmTarget !== undefined;

                      return (
                        <td key={metric.key} className="px-2 py-3 whitespace-nowrap">
                          <div className="flex justify-center gap-3 text-center">
                            {/* ASM Target */}
                            <div className="flex flex-col items-center">
                              <span className={`font-bold text-sm ${
                                isCurrentProfile ? 'text-orange-600' : 'text-gray-800'
                              }`}>
                                {target || 0}
                              </span>
                              <span className="text-xs text-gray-500">Target</span>
                            </div>
                            
                            {/* ASM Achieved */}
                            <div className="flex flex-col items-center">
                              <span
                                className={`font-bold text-sm ${
                                  hasAchievement 
                                    ? "text-green-600" 
                                    : getPerformanceColor(percentage)
                                }`}
                              >
                                {achieved || 0}
                              </span>
                              <div className="text-xs text-gray-500">
                                {percentage}%
                              </div>
                            </div>

                            {/* ZM Target (if available) */}
                            {showAchievementData && hasZMTargetForMetric && (
                              <div className="flex flex-col items-center border-l border-gray-200 pl-2">
                                <span className="font-bold text-blue-600 text-sm">
                                  {zmTarget || 0}
                                </span>
                                <span className="text-xs text-gray-500">ZM</span>
                              </div>
                            )}
                          </div>
                          
                          {/* Progress Bar */}
                          {target > 0 && (
                            <div className="mt-2 flex items-center gap-2">
                              <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    percentage >= 80
                                      ? "bg-green-500"
                                      : percentage >= 60
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                  }`}
                                  style={{ width: `${Math.min(percentage, 100)}%` }}
                                />
                              </div>
                              {hasAchievement && (
                                <div className="w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0"></div>
                              )}
                              {hasZMTargetForMetric && (
                                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                              )}
                            </div>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-2 py-3 whitespace-nowrap">
                      <div className="space-y-2">
                        {/* Overall Progress Bar */}
                        <PerformanceBar
                          target={totalTargets}
                          achieved={totalAchieved}
                          showPercentage={false}
                          size="sm"
                        />
                        
                        {/* Stats */}
                        <div className="flex justify-between items-center text-xs font-semibold">
                          <span className={getPerformanceBgColor(calculatePercentage(totalTargets, totalAchieved)) + " px-2 py-1 rounded"}>
                            {calculatePercentage(totalTargets, totalAchieved)}%
                          </span>
                          <div className="text-gray-600 text-right">
                            <div>{totalAchieved}/{totalTargets}</div>
                            {totalZMTargets > 0 && (
                              <div className="text-blue-600 text-xs">
                                ZM: {totalZMTargets}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Data Source Status */}
                        <div className="flex items-center justify-center gap-1 text-xs">
                          {hasLiveData && (
                            <>
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-green-700 font-medium">Live Data</span>
                            </>
                          )}
                          {isCurrentProfile && (
                            <>
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              <span className="text-orange-700 font-medium">Current Profile</span>
                            </>
                          )}
                          {isMergedData && (
                            <>
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="text-purple-700 font-medium">Merged Data</span>
                            </>
                          )}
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

      {/* Enhanced Legend */}
      {showAchievementData && (
        <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
            <span className="font-semibold">Data Sources:</span>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
              <span>Live achievement data</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-orange-100 border border-orange-300 rounded"></div>
              <span>Current ASM profile</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-purple-100 border border-purple-300 rounded"></div>
              <span>Merged profile + achievements</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded"></div>
              <span>Historical data</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mt-2">
            <span className="font-semibold">Indicators:</span>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>ASM updated achievements</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>ZM assigned targets</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>Current day data</span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}