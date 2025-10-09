import { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";

export default function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onQuickSelect,
  onClose,
}) {
  const [localStartDate, setLocalStartDate] = useState(new Date());
  const [localEndDate, setLocalEndDate] = useState(new Date());
  const [startYear, setStartYear] = useState(new Date().getFullYear());
  const [endYear, setEndYear] = useState(new Date().getFullYear());

  // Initialize local state from props
  useEffect(() => {
    if (startDate) {
      const start = new Date(startDate);
      setLocalStartDate(start);
      setStartYear(start.getFullYear());
    }
    if (endDate) {
      const end = new Date(endDate);
      setLocalEndDate(end);
      setEndYear(end.getFullYear());
    }
  }, [startDate, endDate]);

  const formatDate = useCallback((date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  const formatDateForInput = useCallback((date) => {
    return date.toISOString().split("T")[0];
  }, []);

  const getQuickRanges = useMemo(() => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const thisWeekStart = new Date(today);
    thisWeekStart.setDate(today.getDate() - today.getDay());
    const thisWeekEnd = new Date(today);

    const lastWeekStart = new Date(today);
    lastWeekStart.setDate(today.getDate() - today.getDay() - 7);
    const lastWeekEnd = new Date(lastWeekStart);
    lastWeekEnd.setDate(lastWeekStart.getDate() + 6);

    const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const thisMonthEnd = new Date(today);

    const lastMonthStart = new Date(
      today.getFullYear(),
      today.getMonth() - 1,
      1
    );
    const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

    return [
      { label: "Today", value: "today", start: today, end: today },
      {
        label: "Yesterday",
        value: "yesterday",
        start: yesterday,
        end: yesterday,
      },
      {
        label: "This Week",
        value: "thisWeek",
        start: thisWeekStart,
        end: thisWeekEnd,
      },
      {
        label: "Last Week",
        value: "lastWeek",
        start: lastWeekStart,
        end: lastWeekEnd,
      },
      {
        label: "This Month",
        value: "thisMonth",
        start: thisMonthStart,
        end: thisMonthEnd,
      },
      {
        label: "Last Month",
        value: "lastMonth",
        start: lastMonthStart,
        end: lastMonthEnd,
      },
    ];
  }, []);

  const handleQuickRange = useCallback(
    (range) => {
      setLocalStartDate(range.start);
      setLocalEndDate(range.end);
      setStartYear(range.start.getFullYear());
      setEndYear(range.end.getFullYear());

      // Immediately apply the quick selection
      onStartDateChange(formatDateForInput(range.start));
      onEndDateChange(formatDateForInput(range.end));

      // Auto-close after quick selection
      setTimeout(() => {
        onClose();
      }, 300);
    },
    [onStartDateChange, onEndDateChange, onClose, formatDateForInput]
  );

  const applyDateRange = useCallback(() => {
    onStartDateChange(formatDateForInput(localStartDate));
    onEndDateChange(formatDateForInput(localEndDate));
    onClose();
  }, [
    localStartDate,
    localEndDate,
    onStartDateChange,
    onEndDateChange,
    onClose,
    formatDateForInput,
  ]);

  const clearDateRange = useCallback(() => {
    onStartDateChange("");
    onEndDateChange("");
    onClose();
  }, [onStartDateChange, onEndDateChange, onClose]);

  const handleStartDateChange = useCallback((date) => {
    if (date > localEndDate) {
      return;
    }
    setLocalStartDate(date);
    setStartYear(date.getFullYear());
  }, []);

  const handleEndDateChange = useCallback((date) => {
    if (date < localStartDate) {
      return;
    }
    setLocalEndDate(date);
    setEndYear(date.getFullYear());
  }, []);

  const yearOptions = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let i = currentYear - 10; i <= currentYear + 2; i++) {
      years.push(i);
    }
    return years;
  }, []);

  const renderCalendar = useCallback(
    (date, setDate, year, setYear, isStartDate = true) => {
      const month = date.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const startingDay = firstDay.getDay();

      const days = [];
      for (let i = 0; i < startingDay; i++) {
        days.push(null);
      }
      for (let i = 1; i <= lastDay.getDate(); i++) {
        days.push(new Date(year, month, i));
      }

      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];

      const navigateMonth = (direction) => {
        const newDate = new Date(date);
        newDate.setFullYear(year);
        newDate.setMonth(newDate.getMonth() + direction);
        setDate(newDate);
        setYear(newDate.getFullYear());
      };

      const handleYearChange = (newYear) => {
        const newDate = new Date(date);
        newDate.setFullYear(parseInt(newYear));
        setDate(newDate);
        setYear(parseInt(newYear));
      };

      const isDateInRange = (day) => {
        return day >= localStartDate && day <= localEndDate;
      };

      const isDateSelected = (day) => {
        return day.toDateString() === date.toDateString();
      };

      return (
        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
              type="button"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <div className="flex items-center gap-1 sm:gap-2">
              <span className="font-semibold text-gray-800 text-sm sm:text-base">
                {monthNames[month]}
              </span>
              <select
                value={year}
                onChange={(e) => handleYearChange(e.target.value)}
                className="font-semibold text-gray-800 bg-transparent border border-gray-300 rounded px-1.5 sm:px-2 py-1 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={() => navigateMonth(1)}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
              type="button"
            >
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1.5 sm:mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-gray-500 py-1"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
            {days.map((day, index) => (
              <button
                key={index}
                onClick={() => day && setDate(day)}
                disabled={!day}
                type="button"
                className={`h-6 sm:h-8 text-xs sm:text-sm rounded transition-all ${
                  day
                    ? isDateSelected(day)
                      ? "bg-red-500 text-white shadow-md"
                      : isDateInRange(day)
                      ? "bg-red-50 text-red-600 font-medium"
                      : "hover:bg-gray-100 text-gray-700"
                    : "text-transparent"
                } ${
                  day && isStartDate && day > localEndDate
                    ? "opacity-30 cursor-not-allowed"
                    : day && !isStartDate && day < localStartDate
                    ? "opacity-30 cursor-not-allowed"
                    : ""
                }`}
              >
                {day ? day.getDate() : ""}
              </button>
            ))}
          </div>
        </div>
      );
    },
    [localStartDate, localEndDate, yearOptions]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-2xl lg:max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden mx-2 sm:mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-800">
              Select Date Range
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mt-1">
              {formatDate(localStartDate)} → {formatDate(localEndDate)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 sm:p-2"
            type="button"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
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

        <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(95vh-140px)] sm:max-h-[calc(90vh-140px)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-1">
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base mb-3 sm:mb-4">
                Quick Ranges
              </h4>
              <div className="space-y-1.5 sm:space-y-2">
                {getQuickRanges.map((range, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickRange(range)}
                    type="button"
                    className="w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all duration-200"
                  >
                    <div className="font-medium text-gray-800 text-sm sm:text-base">
                      {range.label}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-600">
                      {formatDate(range.start)} - {formatDate(range.end)}
                    </div>
                  </button>
                ))}
              </div>

              {/* Simple Date Inputs for precise selection */}
              {/* <div className="mt-4 sm:mt-6 space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={formatDateForInput(localStartDate)}
                    onChange={(e) =>
                      handleStartDateChange(new Date(e.target.value))
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={formatDateForInput(localEndDate)}
                    onChange={(e) =>
                      handleEndDateChange(new Date(e.target.value))
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div> */}
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                    Start Date
                  </label>
                  {renderCalendar(
                    localStartDate,
                    handleStartDateChange,
                    startYear,
                    setStartYear,
                    true
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                    End Date
                  </label>
                  {renderCalendar(
                    localEndDate,
                    handleEndDateChange,
                    endYear,
                    setEndYear,
                    false
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed: Removed problematic positioning classes */}
        <div className="flex justify-between items-center p-4 sm:p-6 border-t  border-gray-200 bg-gray-50">
          <button
            onClick={clearDateRange}
            type="button"
            className="px-4 sm:px-6 py-1.5 sm:py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors text-sm sm:text-base"
          >
            Clear Dates
          </button>
          <div className="space-x-2 sm:space-x-3">
            <button
              onClick={onClose}
              type="button"
              className="px-4 sm:px-6 py-1.5 sm:py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors text-sm sm:text-base"
            >
              Cancel
            </button>
            <button
              onClick={applyDateRange}
              type="button"
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium transition-colors shadow-md text-sm sm:text-base"
            >
              Apply Range
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
