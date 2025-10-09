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