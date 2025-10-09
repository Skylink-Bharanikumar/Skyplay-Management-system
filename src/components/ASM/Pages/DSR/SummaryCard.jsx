import { motion } from "framer-motion";

export default function SummaryCard({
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
    purple: "from-purple-50 to-purple-100 border-purple-200",
    amber: "from-amber-50 to-amber-100 border-amber-200",
  };

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.01, transition: { duration: 0.2 } }}
      whileTap={clickable ? { scale: 0.98 } : {}}
      onClick={clickable ? onClick : undefined}
      className={`bg-gradient-to-br ${
        colorClasses[color]
      } border rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-sm ${
        clickable
          ? "cursor-pointer hover:shadow-md transition-all duration-200"
          : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
            {label}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-0.5 sm:mt-1">
            {value}
          </p>
          {subLabel && (
            <p className="text-xs text-gray-500 mt-0.5 sm:mt-1">{subLabel}</p>
          )}
        </div>
        <span className="text-xl sm:text-2xl">{icon}</span>
      </div>
    </motion.div>
  );
}