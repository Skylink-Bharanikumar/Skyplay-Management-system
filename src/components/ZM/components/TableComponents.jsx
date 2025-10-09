// Table Header Component
export function Th({ children, className = "" }) {
  return (
    <th
      className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider border-b-2 border-gray-200 ${className}`}
    >
      {children}
    </th>
  );
}

// Table Data Component
export function Td({ children, className = "" }) {
  return (
    <td
      className={`px-3 sm:px-4 md:px-6 py-3 sm:py-4 whitespace-nowrap text-sm text-gray-900 ${className}`}
    >
      {children}
    </td>
  );
}

// Input Component
export function Input({ type, name, value, onChange, disabled, placeholder }) {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      min="0"
      disabled={disabled}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-2 text-center focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100 text-sm sm:text-base"
    />
  );
}