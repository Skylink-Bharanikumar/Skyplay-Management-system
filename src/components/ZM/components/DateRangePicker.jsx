import { useState } from "react";

// Date Range Picker Component
export default function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onQuickSelect,
  onClose,
}) {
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

  return (
    <div className="relative">
      <div
        className="absolute top-0 left-0 z-50 bg-white rounded-xl shadow-2xl border border-gray-200 p-4"
        style={{ minWidth: "700px" }}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold text-gray-800">Select Date Range</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 p-1"
          >
            ✕
          </button>
        </div>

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
                            currentMonth1.setMonth(currentMonth1.getMonth() - 1)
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
                            currentMonth2.setMonth(currentMonth2.getMonth() + 1)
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
    </div>
  );
}
