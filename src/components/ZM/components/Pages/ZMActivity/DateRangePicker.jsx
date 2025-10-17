import { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";

const DateRangePicker = ({ onDateRangeSelect, onClose }) => {
  const [selectedStart, setSelectedStart] = useState(null);
  const [selectedEnd, setSelectedEnd] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [nextMonth, setNextMonth] = useState(
    new Date(new Date().setMonth(new Date().getMonth() + 1))
  );

  const quickOptions = [
    { label: "Custom" },
    { 
      label: "Today", 
      getDates: () => {
        const today = new Date();
        return { start: today, end: today };
      }
    },
    {
      label: "Yesterday",
      getDates: () => {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return { start: yesterday, end: yesterday };
      },
    },
    {
      label: "Last 7 days",
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 6);
        return { start, end };
      },
    },
    {
      label: "Last 30 days",
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 29);
        return { start, end };
      },
    },
    {
      label: "Last 90 days",
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 89);
        return { start, end };
      },
    },
    {
      label: "Week to date",
      getDates: () => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - end.getDay());
        return { start, end };
      },
    },
    {
      label: "Month to date",
      getDates: () => {
        const end = new Date();
        const start = new Date(end.getFullYear(), end.getMonth(), 1);
        return { start, end };
      },
    },
  ];

  // Normalize date to start of day for accurate comparison
  const normalizeDate = useCallback((date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const getDaysInMonth = useCallback((date) => 
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate(), []);

  const getFirstDayOfMonth = useCallback((date) => 
    new Date(date.getFullYear(), date.getMonth(), 1).getDay(), []);

  const generateCalendarDays = useCallback((month) => {
    const firstDay = getFirstDayOfMonth(month);
    const daysInMonth = getDaysInMonth(month);
    const days = [];

    // Previous month's days
    const prevMonth = new Date(month.getFullYear(), month.getMonth() - 1, 1);
    const daysInPrevMonth = getDaysInMonth(prevMonth);

    for (let i = firstDay - 1; i >= 0; i--) {
      days.push(new Date(prevMonth.getFullYear(), prevMonth.getMonth(), daysInPrevMonth - i));
    }

    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(month.getFullYear(), month.getMonth(), i));
    }

    // Next month filler (42 total for 6 rows)
    const totalCells = 42;
    const nextMonth = new Date(month.getFullYear(), month.getMonth() + 1, 1);
    for (let i = 1; days.length < totalCells; i++) {
      days.push(new Date(nextMonth.getFullYear(), nextMonth.getMonth(), i));
    }

    return days;
  }, [getDaysInMonth, getFirstDayOfMonth]);

  const currentMonthDays = useMemo(
    () => generateCalendarDays(currentMonth),
    [currentMonth, generateCalendarDays]
  );
  
  const nextMonthDays = useMemo(
    () => generateCalendarDays(nextMonth),
    [nextMonth, generateCalendarDays]
  );

  const isDateInRange = useCallback((date) => {
    if (!selectedStart || !selectedEnd) return false;
    const normalizedDate = normalizeDate(date);
    const normalizedStart = normalizeDate(selectedStart);
    const normalizedEnd = normalizeDate(selectedEnd);
    
    return normalizedDate >= normalizedStart && normalizedDate <= normalizedEnd;
  }, [selectedStart, selectedEnd, normalizeDate]);

  const isDateSelected = useCallback((date) => {
    if (!date) return false;
    const normalizedDate = normalizeDate(date);
    const normalizedStart = selectedStart ? normalizeDate(selectedStart) : null;
    const normalizedEnd = selectedEnd ? normalizeDate(selectedEnd) : null;
    
    return (
      (normalizedStart && normalizedStart.getTime() === normalizedDate.getTime()) ||
      (normalizedEnd && normalizedEnd.getTime() === normalizedDate.getTime())
    );
  }, [selectedStart, selectedEnd, normalizeDate]);

  const isCurrentMonth = useCallback((date, month) =>
    date.getMonth() === month.getMonth() && date.getFullYear() === month.getFullYear(), []);

  const handleDateClick = useCallback((date) => {
    if (!date) return;
    const normalized = normalizeDate(date);

    if (!selectedStart) {
      setSelectedStart(date);
    } else if (!selectedEnd) {
      if (normalized < normalizeDate(selectedStart)) {
        setSelectedEnd(selectedStart);
        setSelectedStart(date);
      } else {
        setSelectedEnd(date);
      }
    } else {
      setSelectedStart(date);
      setSelectedEnd(null);
    }
  }, [selectedStart, selectedEnd, normalizeDate]);

  const handleQuickOption = useCallback((option) => {
    if (option.label === "Custom") {
      handleClear();
      return;
    }
    if (option.getDates) {
      const { start, end } = option.getDates();
      setSelectedStart(start);
      setSelectedEnd(end);
    }
  }, []);

  const handleApply = useCallback(() => {
    if (selectedStart && selectedEnd) {
      onDateRangeSelect(selectedStart, selectedEnd);
    }
  }, [selectedStart, selectedEnd, onDateRangeSelect]);

  const handleClear = useCallback(() => {
    setSelectedStart(null);
    setSelectedEnd(null);
  }, []);

  const navigateMonths = useCallback((direction) => {
    const newCurrentMonth = new Date(currentMonth);
    const newNextMonth = new Date(nextMonth);
    
    if (direction === 'prev') {
      newCurrentMonth.setMonth(newCurrentMonth.getMonth() - 1);
      newNextMonth.setMonth(newNextMonth.getMonth() - 1);
    } else {
      newCurrentMonth.setMonth(newCurrentMonth.getMonth() + 1);
      newNextMonth.setMonth(newNextMonth.getMonth() + 1);
    }
    
    setCurrentMonth(newCurrentMonth);
    setNextMonth(newNextMonth);
  }, [currentMonth, nextMonth]);

  const formatDate = useCallback((date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  // Fixed day headers with unique keys
  const dayHeaders = useMemo(() => [
    { key: 'sun', label: 'S' },
    { key: 'mon', label: 'M' },
    { key: 'tue', label: 'T' },
    { key: 'wed', label: 'W' },
    { key: 'thu', label: 'T' },
    { key: 'fri', label: 'F' },
    { key: 'sat', label: 'S' }
  ], []);

  const CalendarGrid = useCallback(({ month, days }) => (
    <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <button
          onClick={() => navigateMonths('prev')}
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Previous month"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-1 sm:gap-2">
          <span className="font-semibold text-gray-800 text-sm sm:text-base">
            {month.toLocaleDateString("en-US", { month: "long" })}
          </span>
          <span className="font-semibold text-gray-800 text-sm sm:text-base">
            {month.getFullYear()}
          </span>
        </div>
        <button
          onClick={() => navigateMonths('next')}
          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Next month"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Fixed day headers with unique keys */}
      <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1.5 sm:mb-2">
        {dayHeaders.map((day) => (
          <div
            key={day.key}
            className="text-center text-xs font-medium text-gray-500 py-1"
          >
            {day.label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
        {days.map((day, idx) => {
          const current = isCurrentMonth(day, month);
          const selected = isDateSelected(day);
          const inRange = isDateInRange(day);

          return (
            <button
              key={`${month.getTime()}-${idx}`}
              onClick={() => handleDateClick(day)}
              disabled={!current}
              className={`
                h-6 sm:h-8 text-xs sm:text-sm rounded transition-all
                ${!current
                  ? "text-gray-300 cursor-default"
                  : selected
                  ? "bg-red-500 text-white shadow-md"
                  : inRange
                  ? "bg-red-50 text-red-600 font-medium"
                  : "hover:bg-gray-100 text-gray-700"
                }
              `}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  ), [navigateMonths, dayHeaders, isCurrentMonth, isDateSelected, isDateInRange, handleDateClick]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-2xl lg:max-w-4xl max-h-[95vh] overflow-hidden mx-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 truncate">
              Select Date Range
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mt-1 truncate">
              {selectedStart && selectedEnd 
                ? `${formatDate(selectedStart)} → ${formatDate(selectedEnd)}`
                : "Select start and end dates"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 sm:p-2 flex-shrink-0 ml-2"
            aria-label="Close"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(95vh-140px)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Quick Select Sidebar */}
            <div className="lg:col-span-1">
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base mb-3 sm:mb-4">
                Quick Select
              </h4>
              <div className="space-y-1.5 sm:space-y-2 max-h-96 overflow-y-auto">
                {quickOptions.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => handleQuickOption(option)}
                    className={`
                      w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg transition-all duration-200 border
                      ${option.label === "Custom"
                        ? "bg-gray-100 text-gray-600 cursor-default border-gray-200"
                        : "border-gray-200 hover:border-red-300 hover:bg-red-50 text-gray-800"
                      }
                    `}
                  >
                    <div className="font-medium text-sm sm:text-base">
                      {option.label}
                    </div>
                    {option.getDates && (
                      <div className="text-xs sm:text-sm text-gray-600 mt-1">
                        {(() => {
                          const dates = option.getDates();
                          return `${formatDate(dates.start)} - ${formatDate(dates.end)}`;
                        })()}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Calendar Grids */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                    Start Date
                  </label>
                  <CalendarGrid month={currentMonth} days={currentMonthDays} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
                    End Date
                  </label>
                  <CalendarGrid month={nextMonth} days={nextMonthDays} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center p-4 sm:p-6 border-t border-gray-200 bg-gray-50 gap-3">
          <button
            onClick={handleClear}
            className="px-4 sm:px-6 py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors text-sm sm:text-base w-full sm:w-auto order-2 sm:order-1"
          >
            Clear Dates
          </button>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto order-1 sm:order-2">
            <button
              onClick={onClose}
              className="px-4 sm:px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors text-sm sm:text-base w-full sm:w-auto"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={!selectedStart || !selectedEnd}
              className="px-4 sm:px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors text-sm sm:text-base w-full sm:w-auto"
            >
              Apply Range
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DateRangePicker;