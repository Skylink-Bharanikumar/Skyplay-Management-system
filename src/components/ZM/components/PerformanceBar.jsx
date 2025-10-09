import { motion } from "framer-motion";

// Optimized Performance Bar Component
export default function PerformanceBar({
  target,
  achieved,
  showPercentage = true,
  size = "md",
}) {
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
}