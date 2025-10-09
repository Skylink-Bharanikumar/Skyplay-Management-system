import { motion } from "framer-motion";

export default function PerformanceBar({ target, achieved }) {
  const percentage = target > 0 ? Math.min(100, Math.round((achieved / target) * 100)) : 0;

  return (
    <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`h-full rounded-full ${
          percentage >= 100
            ? "bg-gradient-to-r from-green-500 to-green-600"
            : percentage >= 75
            ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
            : "bg-gradient-to-r from-red-500 to-red-600"
        }`}
      />
    </div>
  );
}