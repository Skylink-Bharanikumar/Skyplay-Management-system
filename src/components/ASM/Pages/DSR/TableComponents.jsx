import { motion } from "framer-motion";

export function Th({ children, className = "" }) {
  return (
    <th
      className={`px-2 sm:px-3 py-3 text-xs font-semibold text-gray-700 uppercase tracking-wider ${className}`}
    >
      {children}
    </th>
  );
}

export function Input({ type, name, value, onChange, disabled, placeholder }) {
  return (
    <motion.input
      whileFocus={{ scale: 1.01 }}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      min="0"
      disabled={disabled}
      placeholder={placeholder || "0"}
      className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-center focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed text-sm sm:text-base"
    />
  );
}