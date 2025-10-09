import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { metrics } from "../../../../utils/constants";
import {
  fetchAsmTargets,
  setAsmTargets,
  submitAsmAchievements,
  fetchAsmHistory,
  generateHistoricalData,
  transformAsmData,
  apiMetricsMap,
  getDefaultAsmData,
} from "./apiServices";
import SummaryCard from "./SummaryCard";
import DateRangePicker from "./DateRangePicker";
import DSRFormModal from "./DSRFormModal";
import HistoryTable from "./HistoryTable";
import { ZonalManagerModal, DistrictsModal } from "./InfoModals";

export default function DSRFormContent({
  dsrData,
  setDsrData,
  setTeamPerformance,
}) {
  const [historicalData, setHistoricalData] = useState([]);
  const [showDSRModal, setShowDSRModal] = useState(false);
  const [currentFormData, setCurrentFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    remarks: "",
    ...Object.fromEntries(
      metrics.flatMap((m) => [
        [`${m.key}_target`, ""],
        [`${m.key}_achieved`, ""],
      ])
    ),
  });

  const [lockedTargets, setLockedTargets] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [asmData, setAsmData] = useState(getDefaultAsmData());
  const [error, setError] = useState(null);
  const [showZmModal, setShowZmModal] = useState(false);
  const [showDistrictsModal, setShowDistrictsModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [zmTargetsAvailable, setZmTargetsAvailable] = useState(false);

  // Load ASM data on component mount
  useEffect(() => {
    const loadAsmProfileData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Fetch ASM data without date to get profile information
        const data = await fetchAsmTargets();

        if (data) {
          const transformedData = transformAsmData(data);
          setAsmData(transformedData);

          // Check if ZM targets exist for today
          const today = new Date().toISOString().split("T")[0];
          const todayData = await fetchAsmTargets(today);
          setZmTargetsAvailable(todayData?.hasTargets || false);
        }
      } catch (err) {
        console.error("Error loading ASM profile:", err);
        setError("Failed to load profile data");
        setAsmData(getDefaultAsmData());
      } finally {
        setIsLoading(false);
      }
    };

    loadAsmProfileData();
  }, []);

  // Load historical data when date range changes
  useEffect(() => {
    const loadHistoricalData = async () => {
      let start, end;

      if (!startDate && !endDate) {
        // Default to last 30 days if no dates selected
        end = new Date();
        start = new Date();
        start.setDate(start.getDate() - 30);
      } else {
        start = startDate ? new Date(startDate) : new Date();
        end = endDate ? new Date(endDate) : new Date();
      }

      const startStr = start.toISOString().split("T")[0];
      const endStr = end.toISOString().split("T")[0];

      setIsLoading(true);
      setError(null);
      try {
        const historyData = await fetchAsmHistory(startStr, endStr);
        const generatedData = generateHistoricalData(historyData);
        setHistoricalData(generatedData);
      } catch (err) {
        console.error("Error loading historical data:", err);
        setError("Failed to load historical data");
        setHistoricalData([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadHistoricalData();
  }, [startDate, endDate]);

  // Calculate achieved metrics count
  const achievedMetricsCount = useMemo(() => {
    return metrics.filter((metric) => {
      const achieved = currentFormData[`${metric.key}_achieved`];
      return achieved && achieved !== "" && achieved !== "0";
    }).length;
  }, [currentFormData]);

  // Filter historical data by date range
  // Filter historical data by date range
  const filteredHistoricalData = useMemo(() => {
    if (!historicalData.length) return [];

    let filtered = [...historicalData];

    // Filter by date range only if both dates are selected
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      // Normalize dates to start of day for comparison
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);

        return entryDate >= start && entryDate <= end;
      });
    } else if (startDate && !endDate) {
      // If only start date is selected, show from start date onwards
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);

      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        return entryDate >= start;
      });
    } else if (!startDate && endDate) {
      // If only end date is selected, show up to end date
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);

      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        entryDate.setHours(0, 0, 0, 0);
        return entryDate <= end;
      });
    }

    // Sort by date descending (newest first)
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [historicalData, startDate, endDate]);

  // Summary stats based on filtered historical data
  const summaryStats = useMemo(() => {
    if (!filteredHistoricalData.length) return null;

    const totalRecords = filteredHistoricalData.length;
    const uniqueZones = new Set(
      filteredHistoricalData.map((entry) => entry.zoneId)
    ).size;

    // Calculate total targets across all metrics for all entries
    const totalTargets = metrics.reduce((sum, metric) => {
      return (
        sum +
        filteredHistoricalData.reduce((entrySum, entry) => {
          const targetField = `${metric.key}_target`;
          const targetValue = entry[targetField];
          return entrySum + (Number(targetValue) || 0);
        }, 0)
      );
    }, 0);

    // Calculate total achieved across all metrics for all entries
    const totalAchieved = metrics.reduce((sum, metric) => {
      return (
        sum +
        filteredHistoricalData.reduce((entrySum, entry) => {
          const achievedField = `${metric.key}_achieved`;
          const achievedValue = entry[achievedField];
          return entrySum + (Number(achievedValue) || 0);
        }, 0)
      );
    }, 0);

    // Compute overall percentage safely
    const overallPercentage =
      totalTargets > 0 ? (totalAchieved / totalTargets) * 100 : 0;

    return {
      totalRecords,
      uniqueZones,
      totalTargets,
      totalAchieved,
      overallPercentage: Math.round(overallPercentage * 100) / 100,
    };
  }, [filteredHistoricalData]);

  // Handle date change in form - fetch ZM targets for that date
  const handleDateChange = useCallback(async (e) => {
    const { name, value } = e.target;
    setCurrentFormData((prev) => ({ ...prev, [name]: value }));

    // Fetch ZM targets for the selected date
    if (name === "date" && value) {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchAsmTargets(value);

        if (data && data.hasTargets) {
          const transformedData = transformAsmData(data);
          // Update ASM data with targets for the selected date
          setAsmData((prev) => ({
            ...prev,
            metrics: transformedData.metrics,
          }));
          setZmTargetsAvailable(true);
          setError("");
        } else {
          setZmTargetsAvailable(false);
          setError("No targets found from zonal manager for this date");
        }
      } catch (err) {
        console.error("Error loading ZM targets for date:", err);
        setZmTargetsAvailable(false);
        setError("Failed to load targets for this date");
      } finally {
        setIsLoading(false);
      }
    }
  }, []);

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;

      // Use special handler for date changes
      if (name === "date") {
        handleDateChange(e);
        return;
      }

      if (lockedTargets && name.endsWith("_target")) return;
      setCurrentFormData((prev) => ({ ...prev, [name]: value }));
    },
    [lockedTargets, handleDateChange]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setError(null);

      try {
        if (!lockedTargets) {
          // First step: Lock targets
          const targetData = {
            date: currentFormData.date,
            application_target:
              parseFloat(currentFormData.applications_target) || 0,
            pop_target: parseFloat(currentFormData.pop_target) || 0,
            esign_target: parseFloat(currentFormData.esign_target) || 0,
            new_taluk_target: parseFloat(currentFormData.new_taluk_target) || 0,
            new_live_partners_target:
              parseFloat(currentFormData.new_live_partners_target) || 0,
            activations_target:
              parseFloat(currentFormData.activations_target) || 0,
            calls_target: parseFloat(currentFormData.calls_target) || 0,
            sd_collection_target:
              parseFloat(currentFormData.sd_collection_target) || 0,
            remarks: currentFormData.remarks || "",
            target_flag: 1,
            achieve_flag: 0,
          };

          console.log("Submitting target data:", targetData);
          const result = await setAsmTargets(targetData);
          console.log("Target setting result:", result);

          setLockedTargets(true);
          setSuccessMessage(
            "✅ Target set successfully! Form will close in 2 seconds..."
          );

          // Create immediate entry for UI with proper status
          const newEntry = {
            id: `temp-${Date.now()}`,
            date: currentFormData.date,
            displayDate: new Date(currentFormData.date).toLocaleDateString(
              "en-US",
              {
                day: "2-digit",
                month: "short",
                year: "numeric",
              }
            ),
            day: new Date(currentFormData.date).getDate(),
            month: new Date(currentFormData.date).toLocaleString("default", {
              month: "short",
            }),
            year: new Date(currentFormData.date).getFullYear(),
            remarks:
              currentFormData.remarks ||
              `Targets set for ${currentFormData.date}`,
            status: "targets_set",
            // Target fields from form
            applications_target:
              parseFloat(currentFormData.applications_target) || 0,
            pop_target: parseFloat(currentFormData.pop_target) || 0,
            esign_target: parseFloat(currentFormData.esign_target) || 0,
            new_taluk_target: parseFloat(currentFormData.new_taluk_target) || 0,
            new_live_partners_target:
              parseFloat(currentFormData.new_live_partners_target) || 0,
            activations_target:
              parseFloat(currentFormData.activations_target) || 0,
            calls_target: parseFloat(currentFormData.calls_target) || 0,
            sd_collection_target:
              parseFloat(currentFormData.sd_collection_target) || 0,
            // Achievement fields (empty for target submission)
            applications_achieved: 0,
            pop_achieved: 0,
            esign_achieved: 0,
            new_taluk_achieved: 0,
            new_live_partners_achieved: 0,
            activations_achieved: 0,
            calls_achieved: 0,
            sd_collection_achieved: 0,
          };

          console.log("Adding immediate target entry:", newEntry);

          // Add to historical data immediately - replace if exists or add new
          setHistoricalData((prev) => {
            const existingIndex = prev.findIndex(
              (entry) => entry.date === currentFormData.date
            );
            if (existingIndex >= 0) {
              // Replace existing entry
              const updated = [...prev];
              updated[existingIndex] = {
                ...updated[existingIndex],
                ...newEntry,
                status: "targets_set",
              };
              console.log("Replaced existing entry with targets:", updated);
              return updated;
            } else {
              // Add new entry at the beginning
              const newData = [newEntry, ...prev];
              console.log("Added new target entry:", newData);
              return newData;
            }
          });

          // Enhanced refresh logic - force refresh from API after delay
          setTimeout(async () => {
            try {
              const start = startDate ? new Date(startDate) : new Date();
              const end = endDate ? new Date(endDate) : new Date();
              if (!startDate && !endDate) {
                start.setDate(end.getDate() - 30);
              }

              console.log(
                "Force refreshing history from API after target lock..."
              );
              const historyData = await fetchAsmHistory(
                start.toISOString().split("T")[0],
                end.toISOString().split("T")[0]
              );
              console.log(
                "Refreshed API history after target lock:",
                historyData
              );

              if (historyData && historyData.data) {
                const generatedData = generateHistoricalData(historyData);
                console.log(
                  "Generated historical data after refresh:",
                  generatedData
                );
                setHistoricalData(generatedData);

                // Verify the target entry is in the refreshed data
                const targetEntryExists = generatedData.some(
                  (entry) =>
                    entry.date === currentFormData.date &&
                    entry.applications_target > 0
                );
                console.log(
                  "Target entry exists in refreshed data:",
                  targetEntryExists
                );
              }
            } catch (refreshError) {
              console.error(
                "Error refreshing history after target lock:",
                refreshError
              );
              // Even if refresh fails, keep the optimistic update
            }
          }, 1500); // Slightly longer delay to ensure backend processes the request

          // Close modal after success
          setTimeout(() => {
            setShowDSRModal(false);
            setSuccessMessage("");
            setLockedTargets(false);
            // Reset form data but keep the date
            setCurrentFormData((prev) => ({
              date: new Date().toISOString().split("T")[0], // Reset to today
              remarks: "",
              ...Object.fromEntries(
                metrics.flatMap((m) => [
                  [`${m.key}_target`, ""],
                  [`${m.key}_achieved`, ""],
                ])
              ),
            }));
          }, 2000);
        } else {
          // Second step: Submit achievements
          const achievementData = {
            date: currentFormData.date,
            application_achieve:
              parseFloat(currentFormData.applications_achieved) || 0,
            pop_achieve: parseFloat(currentFormData.pop_achieved) || 0,
            esign_achieve: parseFloat(currentFormData.esign_achieved) || 0,
            new_taluk_achieve:
              parseFloat(currentFormData.new_taluk_achieved) || 0,
            new_live_partners_achieve:
              parseFloat(currentFormData.new_live_partners_achieved) || 0,
            activations_achieve:
              parseFloat(currentFormData.activations_achieved) || 0,
            calls_achieve: parseFloat(currentFormData.calls_achieved) || 0,
            sd_collection_achieve:
              parseFloat(currentFormData.sd_collection_achieved) || 0,
            target_flag: 1,
            achieve_flag: 1,
          };

          console.log("Submitting achievement data:", achievementData);
          const result = await submitAsmAchievements(achievementData);
          console.log("Achievement submission result:", result);

          setSuccessMessage("✅ DSR submitted successfully!");

          // Update historical data immediately with achievements
          setHistoricalData((prev) => {
            const updated = prev.map((entry) => {
              if (entry.date === currentFormData.date) {
                const updatedEntry = {
                  ...entry,
                  status: "completed",
                  applications_achieved:
                    parseFloat(currentFormData.applications_achieved) || 0,
                  pop_achieved: parseFloat(currentFormData.pop_achieved) || 0,
                  esign_achieved:
                    parseFloat(currentFormData.esign_achieved) || 0,
                  new_taluk_achieved:
                    parseFloat(currentFormData.new_taluk_achieved) || 0,
                  new_live_partners_achieved:
                    parseFloat(currentFormData.new_live_partners_achieved) || 0,
                  activations_achieved:
                    parseFloat(currentFormData.activations_achieved) || 0,
                  calls_achieved:
                    parseFloat(currentFormData.calls_achieved) || 0,
                  sd_collection_achieved:
                    parseFloat(currentFormData.sd_collection_achieved) || 0,
                };
                console.log("Updated entry with achievements:", updatedEntry);
                return updatedEntry;
              }
              return entry;
            });
            console.log("Updated historical data with achievements:", updated);
            return updated;
          });

          // Also reload from API after a delay to ensure consistency
          setTimeout(async () => {
            try {
              const start = startDate ? new Date(startDate) : new Date();
              const end = endDate ? new Date(endDate) : new Date();
              if (!startDate && !endDate) {
                start.setDate(end.getDate() - 30);
              }

              console.log(
                "Refreshing history from API after achievement submission..."
              );
              const historyData = await fetchAsmHistory(
                start.toISOString().split("T")[0],
                end.toISOString().split("T")[0]
              );
              console.log(
                "Refreshed API history after achievement submission:",
                historyData
              );

              if (historyData && historyData.data) {
                const generatedData = generateHistoricalData(historyData);
                setHistoricalData(generatedData);
              }
            } catch (refreshError) {
              console.error(
                "Error refreshing history after achievement submission:",
                refreshError
              );
              // Keep the optimistic update even if refresh fails
            }
          }, 1500);

          // Close modal and reset
          setTimeout(() => {
            setShowDSRModal(false);
            setSuccessMessage("");
            setCurrentFormData({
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
          }, 2000);
        }
      } catch (err) {
        const errorMessage = lockedTargets
          ? "Failed to submit achievements. Please try again."
          : "Failed to set targets. Please try again.";
        setError(errorMessage);
        console.error("Submission error:", err);

        // On error, force a refresh to get the actual state from server
        setTimeout(async () => {
          try {
            const start = startDate ? new Date(startDate) : new Date();
            const end = endDate ? new Date(endDate) : new Date();
            if (!startDate && !endDate) {
              start.setDate(end.getDate() - 30);
            }

            const historyData = await fetchAsmHistory(
              start.toISOString().split("T")[0],
              end.toISOString().split("T")[0]
            );
            const generatedData = generateHistoricalData(historyData);
            setHistoricalData(generatedData);
          } catch (refreshError) {
            console.error(
              "Error refreshing history after submission error:",
              refreshError
            );
          }
        }, 1000);
      } finally {
        setIsLoading(false);
      }
    },
    [lockedTargets, currentFormData, startDate, endDate, historicalData]
  );

  const handleApplyTargets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAsmTargets(currentFormData.date);

      if (data && data.hasTargets) {
        const updatedFormData = { ...currentFormData };

        metrics.forEach((metric) => {
          const apiKey = apiMetricsMap[metric.key];
          if (apiKey && data[`${apiKey}_target`] !== undefined) {
            updatedFormData[`${metric.key}_target`] =
              data[`${apiKey}_target`].toString();
          }
        });

        setCurrentFormData(updatedFormData);
        setSuccessMessage("Targets applied successfully from zonal manager!");
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setError("No target data available from zonal manager for this date");
      }
    } catch (err) {
      setError("Failed to load targets from zonal manager");
      console.error("Error applying targets:", err);
    } finally {
      setIsLoading(false);
    }
  }, [currentFormData]);

  const handleOpenDSRForm = useCallback(async () => {
    const today = new Date().toISOString().split("T")[0];

    // If we don't have ASM data yet, load it
    if (
      !asmData ||
      !asmData.zonalManager ||
      asmData.zonalManager.name === "Not Assigned"
    ) {
      setIsLoading(true);
      try {
        const data = await fetchAsmTargets();
        if (data) {
          const transformedData = transformAsmData(data);
          setAsmData(transformedData);
        }
      } catch (err) {
        console.error("Error loading ASM data:", err);
      } finally {
        setIsLoading(false);
      }
    }

    // Check if ZM targets exist for today
    setIsLoading(true);
    try {
      const data = await fetchAsmTargets(today);

      if (data) {
        if (data.hasTargets) {
          setZmTargetsAvailable(true);
          setError("");
        } else {
          setZmTargetsAvailable(false);
          setError("No targets found from zonal manager for today");
        }
      }
    } catch (err) {
      console.error("Error checking ZM targets:", err);
      setError("Failed to check zonal manager targets");
    } finally {
      setIsLoading(false);
    }

    setCurrentFormData({
      date: today,
      remarks: "",
      ...Object.fromEntries(
        metrics.flatMap((m) => [
          [`${m.key}_target`, ""],
          [`${m.key}_achieved`, ""],
        ])
      ),
    });
    setLockedTargets(false);
    setShowDSRModal(true);
  }, [asmData]);

  const handleQuickSelect = (option) => {
    const { start, end } = getQuickSelectDates(option);
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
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

  if (isLoading && !asmData) {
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
        className="bg-gradient-to-r from-red-50 to-indigo-50 rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <div className="mb-4 md:mb-0">
            <motion.h1
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-3"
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
            <p className="text-gray-600 text-sm sm:text-base">
              Track and view your daily performance reports
              {asmData?.zonalManager?.name &&
                ` | Targets set by: ${asmData.zonalManager.name}`}
            </p>
          </div>
          <motion.button
            onClick={handleOpenDSRForm}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full md:w-auto bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all text-sm sm:text-base"
          >
            📝 Fill DSR Form
          </motion.button>
        </div>

        <motion.div
          className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Zonal Manager"
              value={asmData?.zonalManager?.name || "Loading..."}
              color="red"
              icon="👨‍💼"
              subLabel={
                asmData?.zonalManager?.region
                  ? `Region: ${asmData.zonalManager.region}`
                  : "Click to view"
              }
              onClick={() => setShowZmModal(true)}
              clickable={true}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Total Districts"
              value={asmData?.districts?.length || 0}
              color="red"
              icon="🗺️"
              subLabel="Click to view districts"
              onClick={() => setShowDistrictsModal(true)}
              clickable={true}
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Day Opening"
              value={asmData?.dayOpeningTime || "09:00 AM"}
              color="amber"
              icon="🌅"
              subLabel="Target set time"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <SummaryCard
              label="Day Closing"
              value={asmData?.dayClosingTime || "06:00 PM"}
              color="purple"
              icon="🌆"
              subLabel="Report submit time"
            />
          </motion.div>
          <motion.div
            variants={itemVariants}
            className="xs:col-span-2 sm:col-span-1"
          >
            <SummaryCard
              label="ZM Targets Status"
              value={zmTargetsAvailable ? "Available" : "Not Set"}
              color={zmTargetsAvailable ? "green" : "gray"}
              icon={zmTargetsAvailable ? "✅" : "❌"}
              subLabel="For today"
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Active Filters Display */}
      {/* Filters Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 md:p-6 border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">
              Filter History
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm">
              View your DSR records by date range
            </p>
          </div>

          {/* Summary Stats */}
          {summaryStats && (
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                {summaryStats.totalRecords} records
              </span>
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                {summaryStats.overallPercentage}% achieved
              </span>
              {(startDate || endDate) && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                  Filtered
                </span>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>

            {/* Date Range Picker Trigger */}
            {showDatePicker ? (
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                onQuickSelect={handleQuickSelect}
                onClose={() => setShowDatePicker(false)}
              />
            ) : (
              <div className="flex items-center gap-2">
                <div
                  onClick={() => setShowDatePicker(true)}
                  className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-gray-50 flex-1 cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  {startDate && endDate
                    ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                        endDate
                      ).toLocaleDateString()}`
                    : startDate
                    ? `From ${new Date(startDate).toLocaleDateString()}`
                    : endDate
                    ? `Until ${new Date(endDate).toLocaleDateString()}`
                    : "Select date range..."}
                </div>
                {(startDate || endDate) && (
                  <button
                    onClick={() => {
                      setStartDate("");
                      setEndDate("");
                    }}
                    className="text-gray-600 hover:text-gray-700 font-medium text-sm px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setStartDate("");
                setEndDate("");
                setShowDatePicker(false);
              }}
              disabled={!startDate && !endDate}
              className={`w-full font-medium py-2.5 px-4 rounded-lg transition-all text-sm ${
                startDate || endDate
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Active Filters Display */}
        <div className="mt-4">
          {(startDate || endDate) && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">Active filters:</span>
              {startDate && (
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                  From: {startDate}
                </span>
              )}
              {endDate && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                  To: {endDate}
                </span>
              )}
              <span className="text-xs text-gray-500">
                ({filteredHistoricalData.length} records found)
              </span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Monthly Data Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">
          📊 DSR History ({filteredHistoricalData.length} records)
        </h2>
        <HistoryTable historicalData={filteredHistoricalData} />
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showDSRModal && (
          <DSRFormModal
            isOpen={showDSRModal}
            onClose={() => setShowDSRModal(false)}
            currentFormData={currentFormData}
            lockedTargets={lockedTargets}
            achievedMetricsCount={achievedMetricsCount}
            isLoading={isLoading}
            error={error}
            successMessage={successMessage}
            asmData={asmData}
            zmTargetsAvailable={zmTargetsAvailable}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            handleApplyTargets={handleApplyTargets}
          />
        )}

        <ZonalManagerModal
          isOpen={showZmModal}
          onClose={() => setShowZmModal(false)}
          zonalManager={asmData?.zonalManager}
        />

        <DistrictsModal
          isOpen={showDistrictsModal}
          onClose={() => setShowDistrictsModal(false)}
          districts={asmData?.districts}
        />
      </AnimatePresence>
    </motion.div>
  );
}

// Helper function for quick date selection
// Helper function for quick date selection
function getQuickSelectDates(option) {
  const today = new Date();
  const start = new Date();

  switch (option) {
    case "today":
      return {
        start: today.toISOString().split("T")[0],
        end: today.toISOString().split("T")[0],
      };
    case "yesterday":
      start.setDate(today.getDate() - 1);
      return {
        start: start.toISOString().split("T")[0],
        end: start.toISOString().split("T")[0],
      };
    case "thisWeek":
      start.setDate(today.getDate() - today.getDay());
      return {
        start: start.toISOString().split("T")[0],
        end: today.toISOString().split("T")[0],
      };
    case "lastWeek":
      start.setDate(today.getDate() - today.getDay() - 7);
      const endLastWeek = new Date(start);
      endLastWeek.setDate(start.getDate() + 6);
      return {
        start: start.toISOString().split("T")[0],
        end: endLastWeek.toISOString().split("T")[0],
      };
    case "thisMonth":
      start.setDate(1);
      return {
        start: start.toISOString().split("T")[0],
        end: today.toISOString().split("T")[0],
      };
    case "lastMonth":
      start.setMonth(today.getMonth() - 1, 1);
      const endLastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      return {
        start: start.toISOString().split("T")[0],
        end: endLastMonth.toISOString().split("T")[0],
      };
    default:
      return { start: "", end: "" };
  }
}
