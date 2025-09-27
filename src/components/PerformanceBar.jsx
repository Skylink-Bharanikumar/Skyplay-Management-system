export default function PerformanceBar({ target, achieved, compact = false }) {
  const percentage = calculatePercentage(target, achieved);
  let barColor = "bg-red-500";
  if (percentage >= 100) barColor = "bg-green-500";
  else if (percentage >= 80) barColor = "bg-blue-500";
  else if (percentage >= 60) barColor = "bg-yellow-500";

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
      <div
        className={`${barColor} h-2.5 rounded-full transition-all duration-500`}
        style={{ width: `${percentage}%` }}
      ></div>
      {!compact && <span className="text-xs font-medium">{percentage}%</span>}
    </div>
  );
}

// Helper function
function calculatePercentage(target, achieved) {
  if (!target || !achieved || target === 0) return 0;
  return Math.min(100, Math.round((achieved / target) * 100));
}