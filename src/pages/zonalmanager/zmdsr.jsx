import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { metrics } from "../../utils/constants";
import { dummyZMData, dummyASMMetrics } from "../../data/dummyASM";
import api from '../../api/axios';

// Generate dummy historical data for ZM - Only current month
const generateZMHistoricalData = (asmList) => {
  const data = [];
  const currentDate = new Date();
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const monthStr = months[currentDate.getMonth()];
  const year = currentDate.getFullYear();

  asmList.forEach((asm) => {
    const asmMetrics = dummyASMMetrics[asm.id] || {};
    const entry = {
      date: `${monthStr} ${year}`,
      month: monthStr,
      year: year,
      asmId: asm.id,
      asmAssigned: asm.user_name || asm.full_name || "Unknown ASM",
      remarks: `${monthStr} ${year} monthly targets for ${asm.user_name || asm.full_name}`,
      ...asmMetrics,
    };
    data.push(entry);
  });

  return data;
};

// Date Range Picker Component
const DateRangePicker = ({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onQuickSelect,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [currentMonth1, setCurrentMonth1] = useState(new Date());
  const [currentMonth2, setCurrentMonth2] = useState(
    new Date(new Date().setMonth(new Date().getMonth() + 1))
  );
  const [hoverDate, setHoverDate] = useState(null);

  const quickOptions = [
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const isDateInRange = (date) => {
    if (!startDate || !endDate) return false;
    const checkDate = new Date(date);
    return checkDate >= new Date(startDate) && checkDate <= new Date(endDate);
  };

  const isDateSelected = (date) => {
    const checkDate = date.toISOString().split("T")[0];
    return checkDate === startDate || checkDate === endDate;
  };

  const handleDateClick = (date) => {
    const dateStr = date.toISOString().split("T")[0];

    if (!startDate || (startDate && endDate)) {
      onStartDateChange(dateStr);
      onEndDateChange(null);
    } else if (startDate && !endDate) {
      if (new Date(dateStr) >= new Date(startDate)) {
        onEndDateChange(dateStr);
      } else {
        onStartDateChange(dateStr);
        onEndDateChange(startDate);
      }
    }
  };

  const handleQuickSelect = (option) => {
    onQuickSelect(option);
    setShowPicker(false);
  };

  const renderCalendar = (monthDate) => {
    const { daysInMonth, startingDayOfWeek, year, month } =
      getDaysInMonth(monthDate);
    const days = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="h-10"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isInRange = isDateInRange(date);
      const isSelected = isDateSelected(date);
      const dateStr = date.toISOString().split("T")[0];

      days.push(
        <button
          key={day}
          type="button"
          onClick={() => handleDateClick(date)}
          onMouseEnter={() => setHoverDate(date)}
          className={`h-10 w-full rounded-lg text-sm font-medium transition-all ${
            isSelected
              ? "bg-red-600 text-white shadow-md"
              : isInRange
              ? "bg-gray-200 text-gray-800"
              : "hover:bg-gray-100 text-gray-700"
          }`}
        >
          {day}
        </button>
      );
    }

    return days;
  };

  const formatDateDisplay = () => {
    if (startDate && endDate) {
      return `${new Date(startDate).toLocaleDateString()} - ${new Date(
        endDate
      ).toLocaleDateString()}`;
    } else if (startDate) {
      return `${new Date(startDate).toLocaleDateString()} - Select end date`;
    }
    return "Select date range";
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowPicker(!showPicker)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-left focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white hover:bg-gray-50 transition-colors"
      >
        {formatDateDisplay()}
      </button>

      {showPicker && (
        <div
          className="absolute top-full mt-2 left-0 z-50 bg-white rounded-xl shadow-2xl border border-gray-200 p-4"
          style={{ minWidth: "700px" }}
        >
          <div className="flex gap-4">
            {/* Calendars */}
            <div className="flex gap-4">
              {[currentMonth1, currentMonth2].map((monthDate, idx) => (
                <div key={idx} className="w-64">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() => {
                        if (idx === 0) {
                          setCurrentMonth1(
                            new Date(
                              currentMonth1.setMonth(
                                currentMonth1.getMonth() - 1
                              )
                            )
                          );
                        }
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      ←
                    </button>
                    <span className="font-semibold text-gray-800">
                      {monthDate.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (idx === 1) {
                          setCurrentMonth2(
                            new Date(
                              currentMonth2.setMonth(
                                currentMonth2.getMonth() + 1
                              )
                            )
                          );
                        }
                      }}
                      className="p-1 hover:bg-gray-100 rounded"
                    >
                      →
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                      <div
                        key={day}
                        className="h-8 flex items-center justify-center text-xs font-semibold text-gray-600"
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {renderCalendar(monthDate)}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Select Options */}
            <div className="border-l border-gray-200 pl-4 w-40">
              <h4 className="font-semibold text-gray-800 mb-3 text-sm">
                Quick Select
              </h4>
              <div className="space-y-2">
                {quickOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleQuickSelect(option.value)}
                    className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-gray-100 text-gray-700 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Date range utilities
const filterDataByDateRange = (data, startDate, endDate) => {
  if (!startDate || !endDate) return data;

  const start = new Date(startDate);
  const end = new Date(endDate);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return data.filter((entry) => {
    const entryYear = entry.year;
    const entryMonthIndex = months.indexOf(entry.month);
    const entryDate = new Date(entryYear, entryMonthIndex, 1);

    return entryDate >= start && entryDate <= end;
  });
};

// API FUNCTIONS - REAL API FOR ASM DATA
// ============================================
const fetchZonalManagerData = async () => {
  try {
    const token = sessionStorage.getItem("token");
    
    // Fetch ASM data from real API
    const asmResponse = await api.get("/asms", {
      headers: { Authorization: `Bearer ${token}` },
    });

    let asmList = [];
    if (asmResponse.data.success && asmResponse.data.data) {
      asmList = asmResponse.data.data.map(asm => ({
        id: asm.id,
        user_id: asm.user_id,
        name: asm.user_name,
        full_name: asm.full_name || asm.user_name,
        email: asm.email,
        role: asm.role,
        state: asm.state?.[0]?.name || "Not specified",
        district: asm.districts?.[0]?.name || "Not specified",
        office: asm.offices?.[0]?.name || "Not specified",
        status: "active" // Default status for real ASMs
      }));
    }

    return {
      zonalManager: dummyZMData.zonalManager, // Keep dummy ZM data
      asmList: asmList,
      historicalData: generateZMHistoricalData(asmList),
      totalASMs: asmList.length,
      activeASMs: asmList.length, // All are active for real data
      dayOpeningTime: "09:00 AM"
    };
  } catch (error) {
    console.error("API Error:", error);
    // Fallback to dummy data if API fails
    return {
      zonalManager: dummyZMData.zonalManager,
      asmList: [],
      historicalData: [],
      totalASMs: 0,
      activeASMs: 0,
      dayOpeningTime: "09:00 AM"
    };
  }
};

const submitTargetsToASM = async (asmId, targets) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, message: "Targets set successfully" });
    }, 500);
  });
};

/*
// Real API for submitting targets (commented out for now)
const submitTargetsToASM = async (asmId, targetsData) => {
  try {
    const token = sessionStorage.getItem("token");
    const response = await axios.post(
      "/api/zmdsr/assign-targets", 
      {
        asmId: asmId,
        date: targetsData.date,
        remarks: targetsData.remarks,
        targets: targetsData.targets
      },
      {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw new Error(error.response?.data?.message || "Failed to assign targets");
  }
};
*/

// Optimized Performance Bar Component
const PerformanceBar = ({
  target,
  achieved,
  showPercentage = true,
  size = "md",
}) => {
  const percentage = Math.min(100, Math.round((achieved / target) * 100));
  const heightClass = size === "sm" ? "h-1.5" : "h-2";

  return (
    <div className="space-y-1">
      <div
        className={`w-full bg-gray-100 rounded-full ${heightClass} overflow-hidden border border-gray-200`}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`h-full rounded-full ${
            percentage >= 80
              ? "bg-green-500"
              : percentage >= 60
              ? "bg-yellow-500"
              : "bg-red-500"
          }`}
        />
      </div>
      {showPercentage && (
        <div className="flex justify-between text-xs text-gray-600">
          <span>Target: {target}</span>
          <span className="font-medium">{percentage}%</span>
          <span>Achieved: {achieved}</span>
        </div>
      )}
    </div>
  );
};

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
  const [error, setError] = useState(null);
  const [showASMModal, setShowASMModal] = useState(false);
  const [showZMProfileModal, setShowZMProfileModal] = useState(false);

  // Memoized calculations
  const setMetricsCount = useMemo(() => {
    return metrics.filter((metric) => {
      const target = currentFormData[`${metric.key}_target`];
      return target && target !== "" && target !== "0";
    }).length;
  }, [currentFormData]);

  // Optimized data filtering
  const filteredData = useMemo(() => {
    if (!zonalManagerData) return [];

    let filtered = zonalManagerData.historicalData;

    // Filter by ASM
    if (selectedASM) {
      filtered = filtered.filter((entry) => entry.asmId === selectedASM);
    }

    // Filter by date range
    if (startDate && endDate) {
      filtered = filterDataByDateRange(filtered, startDate, endDate);
    }

    return filtered;
  }, [zonalManagerData, selectedASM, startDate, endDate]);

  // Load data on component mount - Real API call for ASM data
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchZonalManagerData();
        setZonalManagerData(data);
        setIsLoading(false);
      } catch (err) {
        console.error("Error loading initial data:", err);
        setError("Failed to load data");
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  const handleQuickSelect = (option) => {
    const today = new Date();
    let start, end;

    switch (option) {
      case "today":
        start = end = today.toISOString().split("T")[0];
        break;
      case "yesterday":
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        start = end = yesterday.toISOString().split("T")[0];
        break;
      case "this_week":
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay());
        start = weekStart.toISOString().split("T")[0];
        end = today.toISOString().split("T")[0];
        break;
      case "last_week":
        const lastWeekEnd = new Date(today);
        lastWeekEnd.setDate(today.getDate() - today.getDay() - 1);
        const lastWeekStart = new Date(lastWeekEnd);
        lastWeekStart.setDate(lastWeekEnd.getDate() - 6);
        start = lastWeekStart.toISOString().split("T")[0];
        end = lastWeekEnd.toISOString().split("T")[0];
        break;
      case "this_month":
        start = new Date(today.getFullYear(), today.getMonth(), 1)
          .toISOString()
          .split("T")[0];
        end = today.toISOString().split("T")[0];
        break;
      case "last_month":
        const lastMonthStart = new Date(
          today.getFullYear(),
          today.getMonth() - 1,
          1
        );
        const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
        start = lastMonthStart.toISOString().split("T")[0];
        end = lastMonthEnd.toISOString().split("T")[0];
        break;
      default:
        return;
    }

    setStartDate(start);
    setEndDate(end);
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

      if (!lockedTargets) {
        if (!currentFormData.selectedASM) {
          alert("Please select an ASM to assign targets!");
          return;
        }
        setLockedTargets(true);
      } else {
        try {
          setIsLoading(true);
          const targetsData = {
            date: currentFormData.date,
            remarks: currentFormData.remarks,
            targets: Object.fromEntries(
              metrics.map((m) => [m.key, currentFormData[`${m.key}_target`]])
            ),
          };

          await submitTargetsToASM(currentFormData.selectedASM, targetsData);

          const selectedASMData = zonalManagerData?.asmList.find(
            (asm) => asm.id === currentFormData.selectedASM
          );
          const updatedHistory = [
            {
              ...currentFormData,
              asmAssigned: selectedASMData?.name || selectedASMData?.full_name || "Unknown ASM",
              asmId: currentFormData.selectedASM,
            },
            ...(zonalManagerData?.historicalData || []),
          ];

          setZonalManagerData((prev) =>
            prev
              ? {
                  ...prev,
                  historicalData: updatedHistory,
                }
              : null
          );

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
          setShowDSRModal(false);
          setIsLoading(false);
          alert("Targets assigned to ASM successfully!");
        } catch (err) {
          setError("Failed to assign targets");
          setIsLoading(false);
        }
      }
    },
    [lockedTargets, currentFormData, zonalManagerData]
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
    setShowDSRModal(true);
  }, []);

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
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Zonal Manager <span className="text-red-600">DSR Dashboard</span>
            </h1>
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
            label="Metrics Set"
            value={`${setMetricsCount}/${metrics.length}`}
            color="red"
            icon="📊"
            subLabel="Targets configured"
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
              View target assignments by ASM and date range
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>
            <DateRangePicker
              startDate={startDate}
              endDate={endDate}
              onStartDateChange={setStartDate}
              onEndDateChange={setEndDate}
              onQuickSelect={handleQuickSelect}
            />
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

        <div className="mt-4">
          <button
            onClick={() => {
              setSelectedASM("");
              setStartDate("");
              setEndDate("");
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-all text-sm sm:text-base"
          >
            Clear Filters
          </button>
        </div>
      </motion.div>

      {/* Historical Data Table */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
      >
        <div className="p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center">
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 lg:mb-0">
              Performance History
            </h2>
            <div className="text-sm font-medium text-gray-600 bg-red-50 px-3 sm:px-4 py-2 rounded-lg">
              {filteredData.length} records found
            </div>
          </div>
        </div>

        {filteredData.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="text-gray-400 text-4xl sm:text-5xl mb-4">📊</div>
            <p className="text-gray-500 text-base sm:text-lg font-medium">
              No records found
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              Try adjusting your filters
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gradient-to-r from-gray-100 to-gray-50">
                <tr>
                  <Th>ASM Name</Th>
                  <Th>Period</Th>
                  {metrics.map((metric) => (
                    <Th key={metric.key} className="text-center">
                      <div className="flex flex-col items-center space-y-1">
                        <span className="font-bold text-gray-800 text-xs sm:text-sm">
                          {metric.label}
                        </span>
                        <div className="flex gap-2 sm:gap-4 text-xs font-semibold text-gray-600">
                          <span>Target</span>
                          <span>Achieved</span>
                        </div>
                      </div>
                    </Th>
                  ))}
                  <Th className="text-center">Overall Progress</Th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredData.map((entry, index) => {
                  const totalTargets = metrics.reduce(
                    (sum, m) => sum + (Number(entry[`${m.key}_target`]) || 0),
                    0
                  );
                  const totalAchieved = metrics.reduce(
                    (sum, m) => sum + (Number(entry[`${m.key}_achieved`]) || 0),
                    0
                  );

                  return (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.02 }}
                      className="hover:bg-red-50 transition-colors"
                    >
                      <Td>
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                            {entry.asmAssigned
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <span className="font-semibold text-gray-900 text-sm sm:text-base">
                            {entry.asmAssigned}
                          </span>
                        </div>
                      </Td>
                      <Td>
                        <div className="text-center">
                          <span className="font-bold text-gray-800 block text-sm sm:text-base">
                            {entry.month}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-500">
                            {entry.year}
                          </span>
                        </div>
                      </Td>
                      {metrics.map((metric) => {
                        const target = entry[`${metric.key}_target`];
                        const achieved = entry[`${metric.key}_achieved`];
                        return (
                          <Td key={metric.key}>
                            <div className="flex justify-center gap-3 sm:gap-6 text-center">
                              <div className="flex flex-col">
                                <span className="font-bold text-gray-800 text-sm sm:text-base">
                                  {target}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-bold text-red-600 text-sm sm:text-base">
                                  {achieved}
                                </span>
                              </div>
                            </div>
                          </Td>
                        );
                      })}
                      <Td>
                        <div className="space-y-2 px-2 sm:px-4">
                          <PerformanceBar
                            target={totalTargets}
                            achieved={totalAchieved}
                            showPercentage={false}
                            size="sm"
                          />
                          <div className="flex justify-between text-xs font-medium text-gray-600">
                            <span>
                              {calculatePercentage(totalTargets, totalAchieved)}
                              %
                            </span>
                            <span>
                              {totalAchieved} / {totalTargets}
                            </span>
                          </div>
                        </div>
                      </Td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {showDSRModal && (
          <DSRModal
            show={showDSRModal}
            onClose={() => setShowDSRModal(false)}
            formData={currentFormData}
            lockedTargets={lockedTargets}
            isLoading={isLoading}
            asmList={zonalManagerData?.asmList || []}
            metrics={metrics}
            setMetricsCount={setMetricsCount}
            onChange={handleChange}
            onSubmit={handleSubmit}
            error={error}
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
                              <p className="text-gray-500 text-xs">{asm.email}</p>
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

// Modal Components
function Modal({ onClose, title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 backdrop-blur-md flex items-center justify-center z-50 p-3 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

function DSRModal({
  show,
  onClose,
  formData,
  lockedTargets,
  isLoading,
  asmList,
  metrics,
  setMetricsCount,
  onChange,
  onSubmit,
  error,
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-gray-50">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Set ASM Targets
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              Assign targets for {formData.date}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
          <form className="space-y-4 sm:space-y-6" onSubmit={onSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  required
                  disabled={lockedTargets}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select ASM *
                </label>
                <select
                  name="selectedASM"
                  value={formData.selectedASM}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  required
                  disabled={lockedTargets}
                >
                  <option value="">Choose ASM...</option>
                  {asmList.map((asm) => (
                    <option key={asm.id} value={asm.id}>
                      {asm.name} - {asm.district}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remarks & Notes
                </label>
                <input
                  type="text"
                  name="remarks"
                  value={formData.remarks}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="Add notes..."
                />
              </div>
            </div>

            {formData.selectedASM && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4"
              >
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {asmList
                      .find((a) => a.id === formData.selectedASM)
                      ?.name.split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm sm:text-base">
                      {asmList.find((a) => a.id === formData.selectedASM)?.name}
                    </p>
                    <p className="text-gray-600 text-xs sm:text-sm">
                      {
                        asmList.find((a) => a.id === formData.selectedASM)
                          ?.district
                      }{" "}
                      |{" "}
                      {
                        asmList.find((a) => a.id === formData.selectedASM)
                          ?.state
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <Th>Metric</Th>
                    <Th className="text-center">Target to Set</Th>
                    <Th className="text-center">Current Achievement</Th>
                    <Th className="text-center">Progress</Th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {metrics.map((metric) => {
                    const target = formData[`${metric.key}_target`];
                    const achieved = formData[`${metric.key}_achieved`];
                    return (
                      <tr key={metric.key} className="hover:bg-gray-50">
                        <Td>
                          <div className="flex items-center">
                            <span className="mr-2 text-base sm:text-lg">
                              {metric.icon}
                            </span>
                            <span className="font-medium text-gray-700 text-sm sm:text-base">
                              {metric.label}
                            </span>
                          </div>
                        </Td>
                        <Td>
                          <Input
                            type="number"
                            name={`${metric.key}_target`}
                            value={target}
                            onChange={onChange}
                            disabled={lockedTargets}
                            placeholder="0"
                          />
                        </Td>
                        <Td className="text-center">
                          <span className="font-medium text-gray-600 text-sm sm:text-base">
                            {achieved}
                          </span>
                        </Td>
                        <Td>
                          {target && achieved !== undefined && (
                            <div className="flex items-center justify-center">
                              <span
                                className={`text-xs sm:text-sm font-medium px-2 py-1 rounded ${
                                  calculatePercentage(target, achieved) >= 80
                                    ? "bg-green-100 text-green-800"
                                    : calculatePercentage(target, achieved) >= 60
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {calculatePercentage(target, achieved)}%
                              </span>
                            </div>
                          )}
                        </Td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t gap-3 sm:gap-4">
              <div className="flex items-center space-x-3 sm:space-x-4">
                <span
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
                    lockedTargets
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {lockedTargets ? "Targets Locked" : "Setting Targets"}
                </span>
                <span className="text-xs sm:text-sm text-gray-600">
                  Metrics set: {setMetricsCount}/{metrics.length}
                </span>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all disabled:opacity-50 text-sm sm:text-base"
              >
                {isLoading
                  ? "Processing..."
                  : lockedTargets
                  ? "Assign to ASM"
                  : "Lock Targets"}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Helper Components
function SummaryCard({
  label,
  value,
  color,
  icon,
  subLabel,
  onClick,
  clickable = false,
}) {
  const colorClasses = {
    red: "from-red-50 to-red-100 border-red-200",
    green: "from-green-50 to-green-100 border-green-200",
    purple: "from-red-50 to-red-100 border-red-200",
    amber: "from-amber-50 to-amber-100 border-amber-200",
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={clickable ? { scale: 0.98 } : {}}
      onClick={clickable ? onClick : undefined}
      className={`bg-gradient-to-br ${
        colorClasses[color]
      } border rounded-xl p-3 sm:p-4 shadow-sm ${
        clickable ? "cursor-pointer hover:shadow-md transition-all" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            {label}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-1">
            {value}
          </p>
          {subLabel && <p className="text-xs text-gray-500 mt-1">{subLabel}</p>}
        </div>
        <span className="text-lg sm:text-xl font-semibold text-gray-700">
          {icon}
        </span>
      </div>
    </motion.div>
  );
}

function Th({ children, className = "" }) {
  return (
    <th
      className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-gray-200 ${className}`}
    >
      {children}
    </th>
  );
}

function Td({ children, className = "" }) {
  return (
    <td
      className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-900 ${className}`}
    >
      {children}
    </td>
  );
}

function Input({ type, name, value, onChange, disabled, placeholder }) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      min="0"
      disabled={disabled}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-2 text-center focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 text-sm sm:text-base"
    />
  );
}

function calculatePercentage(target, achieved) {
  if (!target || !achieved || target === 0) return 0;
  return Math.min(100, Math.round((achieved / target) * 100));
}