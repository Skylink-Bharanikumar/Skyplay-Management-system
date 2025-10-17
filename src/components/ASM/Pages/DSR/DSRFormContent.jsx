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
  checkExistingTargets,
} from "./apiServices";
import SummaryCard from "./SummaryCard";
import DateRangePicker from "./DateRangePicker";
import DSRFormModal from "./DSRFormModal";
import HistoryTable from "./HistoryTable";
import { ZonalManagerModal, DistrictsModal } from "./InfoModals";

export default function DSRFormContent() {
  const [historicalData, setHistoricalData] = useState([]);
  const [showDSRModal, setShowDSRModal] = useState(false);
  const [currentFormData, setCurrentFormData] = useState(getInitialFormData());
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
  const [existingEntry, setExistingEntry] = useState(null);
  const [isEditingAchievements, setIsEditingAchievements] = useState(false);
  const [zmDataForDate, setZmDataForDate] = useState(null);

  // Initialize form data
  function getInitialFormData() {
    const today = new Date().toISOString().split("T")[0];
    const formData = { date: today, remarks: "" };

    metrics.forEach((metric) => {
      formData[`${metric.key}_target`] = "";
      formData[`${metric.key}_achieved`] = "";
    });

    return formData;
  }

  // Load ASM profile data
  useEffect(() => {
    loadAsmProfileData();
  }, []);

  // Load historical data when date range changes
  useEffect(() => {
    loadHistoricalData();
  }, [startDate, endDate]);

  const loadAsmProfileData = async () => {
    setIsLoading(true);
    try {
      const data = await fetchAsmTargets();
      if (data) {
        setAsmData(transformAsmData(data));
      }
    } catch (err) {
      console.error("Error loading ASM profile:", err);
      setError("Failed to load profile data");
    } finally {
      setIsLoading(false);
    }
  };

  const loadHistoricalData = async () => {
    let start = startDate ? new Date(startDate) : new Date();
    let end = endDate ? new Date(endDate) : new Date();

    if (!startDate && !endDate) {
      start.setDate(start.getDate() - 30);
    }

    const startStr = start.toISOString().split("T")[0];
    const endStr = end.toISOString().split("T")[0];

    setIsLoading(true);
    try {
      const historyData = await fetchAsmHistory(startStr, endStr);
      const generatedData = generateHistoricalData(historyData);
      setHistoricalData(generatedData);
    } catch (err) {
      console.error("Error loading historical data:", err);
      setError("Failed to load historical data");
    } finally {
      setIsLoading(false);
    }
  };

  // Filter historical data by date range
  const filteredHistoricalData = useMemo(() => {
    if (!historicalData.length) return [];

    let filtered = [...historicalData];

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);

      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        return entryDate >= start && entryDate <= end;
      });
    }

    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [historicalData, startDate, endDate]);

  // Handle date change in form
  const handleDateChange = useCallback(
    async (e) => {
      const { value } = e.target;
      setCurrentFormData((prev) => ({ ...prev, date: value }));

      // Clear ZM data when date changes
      setZmDataForDate(null);
      setZmTargetsAvailable(false);

      if (value) {
        setIsLoading(true);
        try {
          const existingCheck = await checkExistingTargets(value);
          setExistingEntry(existingCheck);

          if (existingCheck.exists) {
            const transformedData = transformAsmData(existingCheck.data);
            const updatedFormData = { ...currentFormData, date: value };

            // Only populate targets and achievements if they exist
            metrics.forEach((metric) => {
              const apiKey = apiMetricsMap[metric.key];
              if (apiKey) {
                updatedFormData[`${metric.key}_target`] =
                  transformedData.metrics[`${apiKey}_target`]?.toString() || "";
                updatedFormData[`${metric.key}_achieved`] =
                  transformedData.achievements[
                    `${apiKey}_achieve`
                  ]?.toString() || "";
              }
            });

            updatedFormData.remarks = existingCheck.data.remarks || "";
            setCurrentFormData(updatedFormData);

            if (existingCheck.data.target_flag === 1) {
              setLockedTargets(true);
              if (existingCheck.isCompleted) {
                setError("Achievements already submitted for this date");
                setIsEditingAchievements(false);
              } else {
                setError("Targets already set. Please fill achievements.");
                setIsEditingAchievements(true);
              }
            } else {
              setLockedTargets(false);
              setIsEditingAchievements(false);
            }
          } else {
            // No existing data - reset form with empty fields
            resetFormForDate(value);
            setError(null);
          }
        } catch (err) {
          console.error("Error loading data for date:", err);
          setError("Failed to load data for this date");
          resetFormForDate(value);
        } finally {
          setIsLoading(false);
        }
      }
    },
    [currentFormData]
  );

  const resetFormForDate = (date) => {
    setLockedTargets(false);
    setExistingEntry(null);
    setIsEditingAchievements(false);
    setZmDataForDate(null);
    setZmTargetsAvailable(false);

    const newFormData = getInitialFormData();
    newFormData.date = date;
    setCurrentFormData(newFormData);
  };

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;

      if (name === "date") {
        handleDateChange(e);
        return;
      }

      if (lockedTargets && name.endsWith("_target") && !isEditingAchievements)
        return;

      setCurrentFormData((prev) => ({ ...prev, [name]: value }));
    },
    [lockedTargets, handleDateChange, isEditingAchievements]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setError(null);

      try {
        if (!lockedTargets && !isEditingAchievements) {
          // Step 1: Set targets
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
          };

          await setAsmTargets(targetData);
          setLockedTargets(true);
          setSuccessMessage(
            "✅ Target set successfully! Form will close in 2 seconds..."
          );

          // Update historical data
          updateHistoricalDataWithTargets();

          setTimeout(() => {
            closeModalAndReset();
          }, 2000);
        } else {
          // Step 2: Submit achievements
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
          };

          // Use submitAsmAchievements with existing targets
          const existingTargets = existingEntry?.data;
          await submitAsmAchievements(achievementData, existingTargets);

          setSuccessMessage("✅ DSR submitted successfully!");

          // Update historical data with achievements
          updateHistoricalDataWithAchievements();

          // Reload historical data to get fresh data from API
          await loadHistoricalData();

          // Close modal after success
          setTimeout(() => {
            closeModalAndReset();
          }, 2000);
        }
      } catch (err) {
        console.error("Submission error:", err);

        // Enhanced error handling with specific messages
        const errorMsg = err.response?.data?.message || err.message || "";

        if (
          errorMsg.toLowerCase().includes("already exists") ||
          errorMsg.toLowerCase().includes("already set") ||
          errorMsg.toLowerCase().includes("duplicate")
        ) {
          setError(`Targets for ${currentFormData.date} are already available`);
        } else if (err.response?.status === 400) {
          // Check if it's a validation error about existing targets
          setError(`Targets for ${currentFormData.date} are already available`);
        } else {
          const defaultErrorMessage =
            lockedTargets || isEditingAchievements
              ? "Failed to submit achievements. Please try again."
              : "Failed to set targets. Please try again.";
          setError(defaultErrorMessage);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [lockedTargets, currentFormData, isEditingAchievements, existingEntry]
  );
  
  const updateHistoricalDataWithTargets = () => {
    const newEntry = {
      id: `temp-${Date.now()}`,
      date: currentFormData.date,
      displayDate: new Date(currentFormData.date).toLocaleDateString("en-US", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      day: new Date(currentFormData.date).getDate(),
      month: new Date(currentFormData.date).toLocaleString("default", {
        month: "short",
      }),
      year: new Date(currentFormData.date).getFullYear(),
      remarks:
        currentFormData.remarks || `Targets set for ${currentFormData.date}`,
      status: "targets_set",
      target_flag: 1,
      achieve_flag: 0,
      // Target fields
      applications_target: parseFloat(currentFormData.applications_target) || 0,
      pop_target: parseFloat(currentFormData.pop_target) || 0,
      esign_target: parseFloat(currentFormData.esign_target) || 0,
      new_taluk_target: parseFloat(currentFormData.new_taluk_target) || 0,
      new_live_partners_target:
        parseFloat(currentFormData.new_live_partners_target) || 0,
      activations_target: parseFloat(currentFormData.activations_target) || 0,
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

    setHistoricalData((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.date === currentFormData.date
      );
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], ...newEntry };
        return updated;
      } else {
        return [newEntry, ...prev];
      }
    });
  };

  const updateHistoricalDataWithAchievements = () => {
    setHistoricalData((prev) =>
      prev.map((entry) => {
        if (entry.date === currentFormData.date) {
          return {
            ...entry,
            status: "completed",
            achieve_flag: 1,
            applications_achieved:
              parseFloat(currentFormData.applications_achieved) || 0,
            pop_achieved: parseFloat(currentFormData.pop_achieved) || 0,
            esign_achieved: parseFloat(currentFormData.esign_achieved) || 0,
            new_taluk_achieved:
              parseFloat(currentFormData.new_taluk_achieved) || 0,
            new_live_partners_achieved:
              parseFloat(currentFormData.new_live_partners_achieved) || 0,
            activations_achieved:
              parseFloat(currentFormData.activations_achieved) || 0,
            calls_achieved: parseFloat(currentFormData.calls_achieved) || 0,
            sd_collection_achieved:
              parseFloat(currentFormData.sd_collection_achieved) || 0,
            remarks: currentFormData.remarks || entry.remarks,
          };
        }
        return entry;
      })
    );
  };

  const closeModalAndReset = () => {
    setShowDSRModal(false);
    setSuccessMessage("");
    setCurrentFormData(getInitialFormData());
    setLockedTargets(false);
    setExistingEntry(null);
    setIsEditingAchievements(false);
    setError(null);
    setZmDataForDate(null);
    setZmTargetsAvailable(false);
  };

  const handleApplyTargets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch ZM targets for the specific date in the form
      const data = await fetchAsmTargets(currentFormData.date);

      if (data?.hasTargets) {
        const updatedFormData = { ...currentFormData };

        metrics.forEach((metric) => {
          const apiKey = apiMetricsMap[metric.key];
          if (apiKey && data[`${apiKey}_target`] !== undefined) {
            updatedFormData[`${metric.key}_target`] =
              data[`${apiKey}_target`].toString();
          }
        });

        setCurrentFormData(updatedFormData);
        // Store ZM data for display in the table
        setZmDataForDate(data);
        setZmTargetsAvailable(true);
        setSuccessMessage(
          "✅ Targets applied successfully from zonal manager!"
        );
        setTimeout(() => setSuccessMessage(""), 3000);
      } else {
        setError("No target data available from zonal manager for this date");
        setZmTargetsAvailable(false);
      }
    } catch (err) {
      setError("Failed to load targets from zonal manager");
      setZmTargetsAvailable(false);
    } finally {
      setIsLoading(false);
    }
  }, [currentFormData]);

  const handleOpenDSRForm = useCallback(async () => {
    const today = new Date().toISOString().split("T")[0];

    // Load ASM data if needed
    if (
      !asmData?.zonalManager?.name ||
      asmData.zonalManager.name === "Not Assigned"
    ) {
      await loadAsmProfileData();
    }

    // Check for existing data for today
    setIsLoading(true);
    try {
      const existingCheck = await checkExistingTargets(today);
      setExistingEntry(existingCheck);

      let initialFormData = getInitialFormData();
      initialFormData.date = today;

      if (existingCheck.exists && existingCheck.data) {
        const transformedData = transformAsmData(existingCheck.data);

        // Only populate if targets are already locked (exist in database)
        metrics.forEach((metric) => {
          const apiKey = apiMetricsMap[metric.key];
          if (apiKey) {
            initialFormData[`${metric.key}_target`] =
              transformedData.metrics[`${apiKey}_target`]?.toString() || "";
            initialFormData[`${metric.key}_achieved`] =
              transformedData.achievements[`${apiKey}_achieve`]?.toString() ||
              "";
          }
        });

        initialFormData.remarks = existingCheck.data.remarks || "";

        if (existingCheck.data.target_flag === 1) {
          setLockedTargets(true);
          if (existingCheck.isCompleted) {
            setError("Achievements already submitted for today");
          } else {
            setError("Targets already set. Please fill achievements.");
            setIsEditingAchievements(true);
          }
        }
      } else {
        // No existing data - clear any error
        setError(null);
      }

      setCurrentFormData(initialFormData);
    } catch (err) {
      setError("Failed to load data for today");
    } finally {
      setIsLoading(false);
    }

    setShowDSRModal(true);
  }, [asmData]);

  // Fixed handleEditAchievements function
  const handleEditAchievements = useCallback(async (date) => {
    setIsLoading(true);
    setError(null);

    try {
      const existingCheck = await checkExistingTargets(date);

      if (existingCheck.exists && existingCheck.data) {
        const transformedData = transformAsmData(existingCheck.data);
        const formData = {
          date: date,
          remarks: existingCheck.data.remarks || "",
        };

        metrics.forEach((metric) => {
          const apiKey = apiMetricsMap[metric.key];
          if (apiKey) {
            formData[`${metric.key}_target`] =
              transformedData.metrics[`${apiKey}_target`]?.toString() || "0";
            formData[`${metric.key}_achieved`] =
              transformedData.achievements[`${apiKey}_achieve`]?.toString() ||
              "0";
          }
        });

        setCurrentFormData(formData);
        setLockedTargets(true);
        setIsEditingAchievements(true);
        setExistingEntry(existingCheck);
        setZmDataForDate(null);
        setZmTargetsAvailable(false);

        setError("Please update your achievements for this date");
        setShowDSRModal(true);
      } else {
        setError("No existing targets found for this date");
      }
    } catch (err) {
      setError("Failed to load data for editing achievements");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuickUpdateAchievements = useCallback(async () => {
    const today = new Date().toISOString().split("T")[0];
    await handleEditAchievements(today);
  }, [handleEditAchievements]);

  const handleQuickSelect = (option) => {
    const { start, end } = getQuickSelectDates(option);
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
  };

  if (isLoading && !asmData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-red-500 mx-auto mb-3"></div>
          <p className="text-gray-600">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="p-4 sm:p-6 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header Section */}
      <div className="bg-gradient-to-r from-red-50 to-indigo-50 rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
          <div className="mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Daily Sales <span className="text-red-500">Report</span>
            </h1>
            <p className="text-gray-600">
              Track and view your daily performance reports
              {asmData?.zonalManager?.name &&
                ` | Targets set by: ${asmData.zonalManager.name}`}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
            <button
              onClick={handleOpenDSRForm}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-6 rounded-lg shadow-lg transition-all"
            >
              📝 Fill DSR Form
            </button>
            <button
              onClick={handleQuickUpdateAchievements}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-6 rounded-lg shadow-lg transition-all"
            >
              📊 Update Today's Achievements
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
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
          <SummaryCard
            label="Total Districts"
            value={asmData?.districts?.length || 0}
            color="red"
            icon="🗺️"
            subLabel="Click to view districts"
            onClick={() => setShowDistrictsModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Day Opening"
            value={asmData?.dayOpeningTime || "09:00 AM"}
            color="amber"
            icon="🌅"
            subLabel="Target set time"
          />
          <SummaryCard
            label="Day Closing"
            value={asmData?.dayClosingTime || "06:00 PM"}
            color="purple"
            icon="🌆"
            subLabel="Report submit time"
          />
          <SummaryCard
            label="ZM Targets Status"
            value={zmTargetsAvailable ? "Applied" : "Not Applied"}
            color={zmTargetsAvailable ? "green" : "gray"}
            icon={zmTargetsAvailable ? "✅" : "❌"}
            subLabel="For selected date"
          />
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              Filter History
            </h2>
            <p className="text-gray-600 text-sm">
              View your DSR records by date range
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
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
                  className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-gray-50 flex-1 cursor-pointer hover:bg-gray-100"
                >
                  {startDate && endDate
                    ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                        endDate
                      ).toLocaleDateString()}`
                    : "Select date range..."}
                </div>
                {(startDate || endDate) && (
                  <button
                    onClick={() => {
                      setStartDate("");
                      setEndDate("");
                    }}
                    className="text-gray-600 hover:text-gray-700 font-medium text-sm px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-6">
          📊 DSR History ({filteredHistoricalData.length} records)
        </h2>
        <HistoryTable
          historicalData={filteredHistoricalData}
          onEditAchievements={handleEditAchievements}
        />
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showDSRModal && (
          <DSRFormModal
            isOpen={showDSRModal}
            onClose={closeModalAndReset}
            currentFormData={currentFormData}
            lockedTargets={lockedTargets}
            isEditingAchievements={isEditingAchievements}
            isLoading={isLoading}
            error={error}
            successMessage={successMessage}
            asmData={asmData}
            zmTargetsAvailable={zmTargetsAvailable}
            zmDataForDate={zmDataForDate}
            existingEntry={existingEntry}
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
