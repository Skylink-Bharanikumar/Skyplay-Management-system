// Date range utilities
export const filterDataByDateRange = (data, startDate, endDate) => {
  if (!startDate || !endDate) return data;

  const start = new Date(startDate);
  const end = new Date(endDate);

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return data.filter((entry) => {
    const entryYear = entry.year;
    const entryMonthIndex = months.indexOf(entry.month);
    const entryDate = new Date(entryYear, entryMonthIndex, 1);

    return entryDate >= start && entryDate <= end;
  });
};

// Calculate percentage helper
export function calculatePercentage(target, achieved) {
  if (!target || !achieved || target === 0) return 0;
  return Math.min(100, Math.round((achieved / target) * 100));
}

// Quick date select handler
export const getQuickSelectDates = (option) => {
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
      return { start: "", end: "" };
  }

  return { start, end };
};