import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { metrics } from "../../utils/constants";
import {
  fetchZonalManagerData,
  submitOrUpdateTargetsToASM,
  // Add this import
} from "./services/apiServices";
import { filterDataByDateRange, getQuickSelectDates } from "./utils/helpers";
import DateRangePicker from "./components/DateRangePicker";
import PerformanceBar from "./components/PerformanceBar";
import SummaryCard from "./components/SummaryCard";
import { Modal } from "./components/Pages/ZMDSR/ModalComponents";
import DSRModal from "./components/Pages/ZMDSR/DSRModal";
import PerformanceHistoryTable from "./components/Pages/ZMDSR/PerformanceHistoryTable";

// Main Component
export default function ZMDSRFormContent() {
  const [showDSRModal, setShowDSRModal] = useState(false);
  const [currentFormData, setCurrentFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    remarks: "",
    selectedASM: "",
    ...Object.fromEntries(
      metrics.flatMap((m) => [
        [`${m.key}_target`, ""],
        [`${m.key}_achieved`, 0],
      ])
    ),
  });

  const [lockedTargets, setLockedTargets] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedASM, setSelectedASM] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [zonalManagerData, setZonalManagerData] = useState(null);
  const [asmAchievementData, setAsmAchievementData] = useState([]);
  const [error, setError] = useState(null);
  const [showASMModal, setShowASMModal] = useState(false);
  const [showZMProfileModal, setShowZMProfileModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Memoized calculations
  const setMetricsCount = useMemo(() => {
    return metrics.filter((metric) => {
      const target = currentFormData[`${metric.key}_target`];
      return target && target !== "";
    }).length;
  }, [currentFormData]);

  // Debug state changes
  useEffect(() => {
    console.log("🔄 startDate changed:", startDate);
  }, [startDate]);

  useEffect(() => {
    console.log("🔄 endDate changed:", endDate);
  }, [endDate]);

  useEffect(() => {
    console.log("🔄 asmAchievementData changed:", asmAchievementData.length, "records");
  }, [asmAchievementData]);

  // Load data on component mount
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        console.log("🚀 Loading initial ZM data...");
        const data = await fetchZonalManagerData();
        setZonalManagerData(data);
        console.log("✅ ZM data loaded successfully");
        setIsLoading(false);
      } catch (err) {
        console.error("❌ Error loading initial data:", err);
        setError("Failed to load data");
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

//   // Load ASM achievement data when date range changes
// useEffect(() => {
//   console.log("📅 Date range useEffect triggered:", { startDate, endDate });
  
//   const loadASMAchievementData = async () => {
//     // Check if BOTH dates are set
//     if (startDate && endDate) {
//       try {
//         console.log("🔄 Starting ASM achievement data fetch with profile...");
//         setIsLoading(true);
        
//         // Get current date for profile data
//         const currentDate = new Date().toISOString().split("T")[0];
        
//         // Use the enhanced version with retry logic
//         const achievementData = await fetchASMAchievementDataWithRetry(startDate, endDate, currentDate);
        
//         console.log("🎯 ASM achievement data with profile received:", achievementData);
//         setAsmAchievementData(achievementData);
//         console.log("✅ ASM achievement data loaded:", achievementData.length, "records");
        
//         // Clear any previous errors
//         setError(null);
//       } catch (err) {
//         console.error("❌ Error loading ASM achievement data:", err);
//         setError("Failed to load achievement data: " + err.message);
//         setAsmAchievementData([]);
//       } finally {
//         setIsLoading(false);
//       }
//     } else {
//       console.log("⏸️ Date range incomplete, clearing achievement data");
//       setAsmAchievementData([]);
//     }
//   };

//   loadASMAchievementData();
// }, [startDate, endDate]);

//   // Test function to manually trigger the API call
// const testAchievementAPI = async () => {
//   console.log("🧪 TEST: Manually triggering achievement API...");
//   try {
//     setIsLoading(true);
//     const currentDate = new Date().toISOString().split("T")[0];
//     const testData = await fetchASMAchievementDataWithRetry("2025-10-01", "2025-10-10", currentDate);
//     console.log("🧪 TEST Result:", testData);
//     setAsmAchievementData(testData);
//     setSuccessMessage(`Test API call completed! Found ${testData.length} records`);
    
//     // Auto-clear success message after 3 seconds
//     setTimeout(() => {
//       setSuccessMessage("");
//     }, 3000);
//   } catch (error) {
//     console.error("🧪 TEST Error:", error);
//     setError("Test API call failed: " + error.message);
//   } finally {
//     setIsLoading(false);
//   }
// };

// // Enhanced test function for ASM profile API only
// const testASMProfileAPI = async () => {
//   console.log("🧪 TEST: Testing ASM Profile API...");
//   try {
//     setIsLoading(true);
//     const currentDate = new Date().toISOString().split("T")[0];
//     const profileData = await fetchASMProfileDetails(currentDate);
//     console.log("🧪 ASM Profile TEST Result:", profileData);
    
//     if (profileData) {
//       setSuccessMessage(`ASM Profile API test completed! Found profile for ${profileData.date}`);
//       // Add to achievement data for display
//       setAsmAchievementData(prev => {
//         const filtered = prev.filter(item => item.date !== currentDate);
//         return [profileData, ...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
//       });
//     } else {
//       setSuccessMessage("ASM Profile API test completed but no profile found for today");
//     }
    
//     setTimeout(() => {
//       setSuccessMessage("");
//     }, 3000);
//   } catch (error) {
//     console.error("🧪 ASM Profile TEST Error:", error);
//     setError("ASM Profile API test failed: " + error.message);
//   } finally {
//     setIsLoading(false);
//   }
// };

  // Enhanced data filtering for combined historical and achievement data
  const filteredData = useMemo(() => {
    if (!zonalManagerData) return [];

    let filtered = [...zonalManagerData.historicalData];

    console.log("🔄 Starting data filtering:", {
      historicalRecords: zonalManagerData.historicalData.length,
      achievementRecords: asmAchievementData.length,
      selectedASM,
      startDate,
      endDate
    });

    // Merge with ASM achievement data (which now includes profile data)
    if (asmAchievementData.length > 0) {
      console.log("🎯 Merging ASM achievement and profile data");
      
      // Create a map of achievement data by date for quick lookup
      const achievementMap = new Map();
      asmAchievementData.forEach(entry => {
        achievementMap.set(entry.date, entry);
      });

      // Update historical data with achievement and profile data
      filtered = filtered.map(entry => {
        const achievement = achievementMap.get(entry.date);
        if (achievement) {
          console.log("🔗 Merging data for date:", entry.date);
          return {
            ...entry,
            // Update achieved values from ASM data
            applications_achieved: achievement.applications_achieved,
            pop_achieved: achievement.pop_achieved,
            esign_achieved: achievement.esign_achieved,
            calls_achieved: achievement.calls_achieved,
            new_live_partners_achieved: achievement.new_live_partners_achieved,
            activations_achieved: achievement.activations_achieved,
            sd_collection_achieved: achievement.sd_collection_achieved,
            new_taluk_achieved: achievement.new_taluk_achieved,
            // Add ZM target comparison if available
            zm_applications_target: achievement.zm_applications_target,
            zm_pop_target: achievement.zm_pop_target,
            zm_esign_target: achievement.zm_esign_target,
            zm_calls_target: achievement.zm_calls_target,
            zm_new_live_partners_target: achievement.zm_new_live_partners_target,
            zm_activations_target: achievement.zm_activations_target,
            zm_sd_collection_target: achievement.zm_sd_collection_target,
            zm_new_taluk_target: achievement.zm_new_taluk_target,
            // Data source info
            dataSource: achievement.dataSource || 'historical',
            hasLiveData: true
          };
        }
        return {
          ...entry,
          dataSource: 'historical',
          hasLiveData: false
        };
      });

      // Add any achievement data that doesn't exist in historical data
      asmAchievementData.forEach(achievement => {
        const existsInHistorical = filtered.some(entry => entry.date === achievement.date);
        if (!existsInHistorical) {
          console.log("➕ Adding new achievement data for date:", achievement.date);
          filtered.push({
            id: achievement.id,
            date: achievement.date,
            asmId: achievement.asmId || 'unknown',
            asmAssigned: achievement.asmName || 'ASM',
            // Targets from achievement data
            applications_target: achievement.applications_target,
            pop_target: achievement.pop_target,
            esign_target: achievement.esign_target,
            calls_target: achievement.calls_target,
            new_live_partners_target: achievement.new_live_partners_target,
            activations_target: achievement.activations_target,
            sd_collection_target: achievement.sd_collection_target,
            new_taluk_target: achievement.new_taluk_target,
            // Achievements from achievement data
            applications_achieved: achievement.applications_achieved,
            pop_achieved: achievement.pop_achieved,
            esign_achieved: achievement.esign_achieved,
            calls_achieved: achievement.calls_achieved,
            new_live_partners_achieved: achievement.new_live_partners_achieved,
            activations_achieved: achievement.activations_achieved,
            sd_collection_achieved: achievement.sd_collection_achieved,
            new_taluk_achieved: achievement.new_taluk_achieved,
            // ZM targets if available
            zm_applications_target: achievement.zm_applications_target,
            zm_pop_target: achievement.zm_pop_target,
            zm_esign_target: achievement.zm_esign_target,
            zm_calls_target: achievement.zm_calls_target,
            zm_new_live_partners_target: achievement.zm_new_live_partners_target,
            zm_activations_target: achievement.zm_activations_target,
            zm_sd_collection_target: achievement.zm_sd_collection_target,
            zm_new_taluk_target: achievement.zm_new_taluk_target,
            // Additional fields
            month: new Date(achievement.date).toLocaleString("default", { month: "long" }),
            year: new Date(achievement.date).getFullYear(),
            remarks: "",
            dataSource: achievement.dataSource || 'achievement_api',
            hasLiveData: true
          });
        }
      });
    }

    // Apply filters
    if (selectedASM) {
      filtered = filtered.filter(
        (entry) => entry.asmId.toString() === selectedASM.toString()
      );
    }

    if (startDate && endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        const start = new Date(startDate);
        const end = new Date(endDate);

        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        entryDate.setHours(0, 0, 0, 0);

        return entryDate >= start && entryDate <= end;
      });
    }

    console.log("✅ Final filtered data:", filtered.length, "records");
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [zonalManagerData, selectedASM, startDate, endDate, asmAchievementData]);

  const handleQuickSelect = (option) => {
    const { start, end } = getQuickSelectDates(option);
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
  };

  // Event handlers
  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      if (lockedTargets && name.endsWith("_target")) return;
      setCurrentFormData((prev) => ({ ...prev, [name]: value }));
    },
    [lockedTargets]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError(null);
      setSuccessMessage("");

      // Basic validation
      if (!currentFormData.selectedASM) {
        setError("Please select an ASM to assign targets!");
        return;
      }

      if (!currentFormData.date) {
        setError("Please select a date");
        return;
      }

      // Check for duplicate date using the actual date field from API
      const duplicate = zonalManagerData?.historicalData.find(
        (entry) =>
          entry.asmId.toString() === currentFormData.selectedASM.toString() &&
          entry.date === currentFormData.date
      );

      if (duplicate) {
        setError(
          `Target already exists for ${currentFormData.date}. Please select a different date.`
        );
        return;
      }

      // Validate that all metrics are filled (allow 0 values)
      const emptyMetrics = metrics.filter((metric) => {
        const value = currentFormData[`${metric.key}_target`];
        return !value || value === "";
      });

      if (emptyMetrics.length > 0) {
        setError("All fields must be filled");
        return;
      }

      // Submit to API
      try {
        setIsLoading(true);
        setError(null);

        // Map form data to API payload with correct field names
        const targetsData = {
          date: currentFormData.date,
          remarks: currentFormData.remarks,
          targets: {
            applications: currentFormData.applications_target,
            pop: currentFormData.pop_target,
            esign: currentFormData.esign_target,
            calls: currentFormData.calls_target,
            new_live_partners: currentFormData.new_live_partners_target,
            activations: currentFormData.activations_target,
            sd_collection: currentFormData.sd_collection_target,
            new_taluk: currentFormData.new_taluk_target,
          },
        };

        console.log("📤 Submitting targets:", {
          asmId: currentFormData.selectedASM,
          targetsData,
        });

        const result = await submitOrUpdateTargetsToASM(
          currentFormData.selectedASM,
          targetsData
        );

        console.log("✅ Submission successful:", result);

        // Success handling - refresh data to get updated historical data
        const updatedData = await fetchZonalManagerData();
        setZonalManagerData(updatedData);

        // Reload ASM achievement data if date range is set
        if (startDate && endDate) {
          const currentDate = new Date().toISOString().split("T")[0];
          const achievementData = await fetchASMAchievementData(startDate, endDate, currentDate);
          setAsmAchievementData(achievementData);
        }

        // Show success message
        setSuccessMessage("Target assigned successfully!");

        // Reset form after successful submission
        setTimeout(() => {
          setCurrentFormData({
            date: new Date().toISOString().split("T")[0],
            remarks: "",
            selectedASM: "",
            ...Object.fromEntries(
              metrics.flatMap((m) => [
                [`${m.key}_target`, ""],
                [`${m.key}_achieved`, 0],
              ])
            ),
          });
          setSuccessMessage("");
          setShowDSRModal(false);
        }, 2000);

        setIsLoading(false);
      } catch (err) {
        console.error("❌ Submission failed:", err);
        setError(err.message || "Failed to assign targets. Please try again.");
        setIsLoading(false);
      }
    },
    [currentFormData, zonalManagerData, metrics, startDate, endDate]
  );

  const handleOpenDSRForm = useCallback(() => {
    setCurrentFormData({
      date: new Date().toISOString().split("T")[0],
      remarks: "",
      selectedASM: "",
      ...Object.fromEntries(
        metrics.flatMap((m) => [
          [`${m.key}_target`, ""],
          [`${m.key}_achieved`, 0],
        ])
      ),
    });
    setLockedTargets(false);
    setError(null);
    setShowDSRModal(true);
  }, []);

  // Calculate summary statistics for the filtered data
  const summaryStats = useMemo(() => {
    if (!filteredData.length) return null;

    const totalRecords = filteredData.length;
    const uniqueASMs = new Set(filteredData.map((entry) => entry.asmId)).size;

    // Calculate total targets and achievements across all metrics
    const totalTargets = metrics.reduce((sum, metric) => {
      return (
        sum +
        filteredData.reduce((entrySum, entry) => {
          const targetField = `${metric.key}_target`;
          // Handle both string and number values properly
          const targetValue = entry[targetField];
          return entrySum + (Number(targetValue) || 0);
        }, 0)
      );
    }, 0);

    const totalAchieved = metrics.reduce((sum, metric) => {
      return (
        sum +
        filteredData.reduce((entrySum, entry) => {
          const achievedField = `${metric.key}_achieved`;
          // Handle both string and number values properly
          const achievedValue = entry[achievedField];
          return entrySum + (Number(achievedValue) || 0);
        }, 0)
      );
    }, 0);

    const overallPercentage =
      totalTargets > 0 ? (totalAchieved / totalTargets) * 100 : 0;

    return {
      totalRecords,
      uniqueASMs,
      totalTargets,
      totalAchieved,
      overallPercentage: Math.round(overallPercentage * 100) / 100,
    };
  }, [filteredData, metrics]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  if (isLoading && !zonalManagerData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-red-500 mx-auto mb-3 sm:mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          <div>
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Zonal Manager{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
                DSR
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                />
              </span>
            </motion.h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Set targets and monitor ASM performance
              {zonalManagerData?.zonalManager?.name &&
                ` | Manager: ${zonalManagerData.zonalManager.name}`}
            </p>
          </div>
          <motion.button
            onClick={handleOpenDSRForm}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full lg:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all text-sm sm:text-base"
          >
            Set ASM Targets
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          <SummaryCard
            label="Profile"
            value={zonalManagerData?.zonalManager?.name?.split(" ")[0] || "ZM"}
            color="red"
            icon="👤"
            subLabel="Click to view details"
            onClick={() => setShowZMProfileModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Total ASMs"
            value={zonalManagerData?.totalASMs || 0}
            color="red"
            icon="👥"
            subLabel="Click to view ASMs"
            onClick={() => setShowASMModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Active ASMs"
            value={zonalManagerData?.activeASMs || 0}
            color="red"
            icon="✅"
            subLabel="Click to view status"
            onClick={() => setShowASMModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Day Opening"
            value={zonalManagerData?.dayOpeningTime || "09:00 AM"}
            color="red"
            icon="⏰"
            subLabel="Target set time"
          />
          <SummaryCard
            label="Day Closing"
            value={zonalManagerData?.dayClosingTime || "06:00 PM"}
            color="red"
            icon="⏰"
            subLabel="Target Achieved time"
          />
        </div>
      </motion.div>

      {/* Filters Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              Filter History
            </h2>
            <p className="text-gray-600 text-sm">
              View target assignments and ASM achievements by date range
              {asmAchievementData.length > 0 && (
                <span className="text-green-600 font-medium ml-2">
                  • {asmAchievementData.length} achievement records loaded
                </span>
              )}
            </p>
          </div>

          {/* Summary Stats */}
          {summaryStats && (
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {summaryStats.totalRecords} records
              </span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                {summaryStats.uniqueASMs} ASMs
              </span>
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                {summaryStats.overallPercentage}% achieved
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>

            {/* Conditional rendering for date range display */}
            {showDatePicker ? (
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={(date) => {
                  setStartDate(date);
                  // Auto-close when both dates are selected
                  if (date && endDate) {
                    setShowDatePicker(false);
                  }
                }}
                onEndDateChange={(date) => {
                  setEndDate(date);
                  // Auto-close when both dates are selected
                  if (startDate && date) {
                    setShowDatePicker(false);
                  }
                }}
                onQuickSelect={handleQuickSelect}
                onClose={() => setShowDatePicker(false)}
              />
            ) : startDate || endDate ? (
              <div className="flex items-center gap-2">
                <div className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-gray-50 flex-1">
                  {startDate && endDate
                    ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                        endDate
                      ).toLocaleDateString()}`
                    : startDate
                    ? `${new Date(
                        startDate
                      ).toLocaleDateString()} - Select end date`
                    : "Select date range"}
                </div>
                <button
                  onClick={() => setShowDatePicker(true)}
                  className="text-red-600 hover:text-red-700 font-medium text-sm px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Change
                </button>
                <button
                  onClick={() => {
                    setStartDate("");
                    setEndDate("");
                    setAsmAchievementData([]);
                  }}
                  className="text-gray-600 hover:text-gray-700 font-medium text-sm px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Clear
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowDatePicker(true)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 text-left transition-colors"
              >
                Select date range...
              </button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ASM Filter
            </label>
            <select
              value={selectedASM}
              onChange={(e) => setSelectedASM(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
            >
              <option value="">All ASMs</option>
              {zonalManagerData?.asmList.map((asm) => (
                <option key={asm.id} value={asm.id}>
                  {asm.name} - {asm.district}
                </option>
              ))}
            </select>
          </div>
        </div>

        Test API Buttons - Temporary for debugging
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => {
              setSelectedASM("");
              setStartDate("");
              setEndDate("");
              setAsmAchievementData([]);
              setShowDatePicker(false);
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-all text-sm sm:text-base"
          >
            Clear Filters
          </button>

          {/* Test API Buttons */}
          {/* <button
            onClick={testAchievementAPI}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all text-sm"
          >
            Test Achievement API
          </button>
          
          <button
            onClick={testASMProfileAPI}
            className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all text-sm"
          >
            Test Profile API
          </button> */}

          {/* Active Filters Display */}
          {(selectedASM || startDate || endDate) && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">Active filters:</span>
              {selectedASM && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                  ASM:{" "}
                  {
                    zonalManagerData?.asmList.find(
                      (asm) => asm.id.toString() === selectedASM.toString()
                    )?.name
                  }
                </span>
              )}
              {startDate && endDate && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                  {startDate} to {endDate}
                </span>
              )}
              {asmAchievementData.length > 0 && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                  {asmAchievementData.length} achievement records
                </span>
              )}
            </div>
          )}
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}
      </motion.div>

      {/* Historical Data Table */}
      <PerformanceHistoryTable
        filteredData={filteredData}
        metrics={metrics}
        itemVariants={itemVariants}
        showAchievementData={asmAchievementData.length > 0}
      />

      {/* Modals */}
      <AnimatePresence>
        {showDSRModal && (
          <DSRModal
            show={showDSRModal}
            onClose={() => {
              setShowDSRModal(false);
              setError(null);
              setSuccessMessage("");
            }}
            formData={currentFormData}
            lockedTargets={false}
            isLoading={isLoading}
            asmList={zonalManagerData?.asmList || []}
            metrics={metrics}
            setMetricsCount={setMetricsCount}
            onChange={handleChange}
            onSubmit={handleSubmit}
            error={error}
            historicalData={zonalManagerData?.historicalData || []}
            successMessage={successMessage}
          />
        )}

        {showZMProfileModal && (
          <Modal
            onClose={() => setShowZMProfileModal(false)}
            title="Zonal Manager Profile"
          >
            {zonalManagerData?.zonalManager ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                    {zonalManagerData.zonalManager.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                      {zonalManagerData.zonalManager.name}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {zonalManagerData.zonalManager.zone}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {zonalManagerData.zonalManager.email}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 ml-5">
                      Phone:
                    </span>
                    <p className="text-gray-600 text-sm sm:text-base ml-5">
                      {zonalManagerData.zonalManager.phone}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Region:</span>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {zonalManagerData.zonalManager.region}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 ml-5">
                      Employee ID:
                    </span>
                    <p className="text-gray-600 text-sm sm:text-base ml-5">
                      {zonalManagerData.zonalManager.employeeId}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No profile data available</p>
            )}
          </Modal>
        )}

        {showASMModal && (
          <Modal
            onClose={() => setShowASMModal(false)}
            title="Area Sales Managers"
          >
            {zonalManagerData?.asmList &&
            zonalManagerData.asmList.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <p className="text-gray-600 text-sm sm:text-base">
                    Total ASMs: {zonalManagerData.asmList.length} | Active:{" "}
                    {zonalManagerData.activeASMs}
                  </p>
                </div>
                <div className="grid gap-3 max-h-80 sm:max-h-96 overflow-y-auto">
                  {zonalManagerData.asmList.map((asm) => (
                    <div
                      key={asm.id}
                      className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                            {asm.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                              {asm.name}
                            </h4>
                            <p className="text-gray-600 text-xs sm:text-sm">
                              {asm.district} | {asm.state}
                            </p>
                            <p className="text-gray-500 text-xs">
                              Office: {asm.office}
                            </p>
                            {asm.email && (
                              <p className="text-gray-500 text-xs">
                                {asm.email}
                              </p>
                            )}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            asm.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {asm.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No ASMs found</p>
            )}
          </Modal>
        )}
      </AnimatePresence>
    </motion.div>
  );
}