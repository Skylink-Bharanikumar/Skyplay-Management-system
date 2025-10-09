// import { useState, useEffect, useMemo, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { metrics } from "../../../utils/constants";
// import api from "../../../api/axios";

// // Correct API metrics mapping - updated to match exact API field names
// const apiMetricsMap = {
//   applications: "application",
//   pop: "pop", 
//   esign: "esign",
//   new_taluk: "new_taluk",
//   new_live_partners: "new_live_partners", 
//   activations: "activations",
//   calls: "calls",
//   sd_collection: "sd_collection"
// };

// // Generate historical data from API response - FIXED field mappings
// const generateHistoricalData = (apiData) => {
//   if (!apiData || !apiData.data) return [];
  
//   return apiData.data.map(entry => {
//     const date = new Date(entry.date);
//     const monthStr = date.toLocaleString('default', { month: 'long' });
//     const year = date.getFullYear();
    
//     return {
//       date: `${monthStr} ${year}`,
//       month: monthStr,
//       year: year,
//       remarks: `${monthStr} ${year} monthly performance report`,
//       // Map API fields to our metric keys - FIXED to match exact API response
//       applications_target: entry.application_target || 0,
//       applications_achieved: entry.application_achieve || 0,
//       pop_target: entry.pop_target || 0,
//       pop_achieved: entry.pop_achieve || 0,
//       esign_target: entry.esign_target || 0,
//       esign_achieved: entry.esign_achieve || 0,
//       new_taluk_target: entry.new_taluk_target || 0,
//       new_taluk_achieved: entry.new_taluk_achieve || 0,
//       new_live_partners_target: entry.new_live_partners_target || 0,
//       new_live_partners_achieved: entry.new_live_partners_achieve || 0,
//       activations_target: entry.activations_target || 0,
//       activations_achieved: entry.activations_achieve || 0,
//       calls_target: entry.calls_target || 0,
//       calls_achieved: entry.calls_achieve || 0,
//       sd_collection_target: entry.sd_collection_target || 0,
//       sd_collection_achieved: entry.sd_collection_achieve || 0,
//       // Store ZM targets for reference
//       zm_targets: entry.zm_targets || {}
//     };
//   });
// };

// // API Functions
// const fetchAsmTargets = async (date) => {
//   try {
//     const token = sessionStorage.getItem("token");
//     const response = await api.get(`/api/asm/targets/?date=${date}`, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     });

//     if (response.data && response.data.status === "success" && response.data.data.length > 0) {
//       return response.data.data[0]; // Return first entry as current target
//     } else {
//       throw new Error("No data found");
//     }
//   } catch (error) {
//     console.error("API Error fetching ASM targets:", error);
//     return null;
//   }
// };

// const setAsmTargets = async (targetData) => {
//   try {
//     const token = sessionStorage.getItem("token");
//     const response = await api.post("/api/asm/set-target/", targetData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "application/json",
//       },
//     });

//     if (response.data && response.data.status === "success") {
//       return response.data;
//     } else {
//       throw new Error("Failed to set targets");
//     }
//   } catch (error) {
//     console.error("API Error setting ASM targets:", error);
//     throw error;
//   }
// };

// const fetchAsmHistory = async (startDate, endDate) => {
//   try {
//     const token = sessionStorage.getItem("token");
//     const response = await api.get(
//       `/api/asm/targets-achievement/?start_date=${startDate}&end_date=${endDate}`,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       }
//     );

//     if (response.data && response.data.status === "success") {
//       return response.data;
//     } else {
//       throw new Error("No historical data found");
//     }
//   } catch (error) {
//     console.error("API Error fetching ASM history:", error);
//     return { status: "error", data: [], count: 0 };
//   }
// };

// const PerformanceBar = ({ target, achieved }) => {
//   const percentage = target > 0 ? Math.min(100, Math.round((achieved / target) * 100)) : 0;

//   return (
//     <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2 overflow-hidden">
//       <motion.div
//         initial={{ width: 0 }}
//         animate={{ width: `${percentage}%` }}
//         transition={{ duration: 0.5, ease: "easeOut" }}
//         className={`h-full rounded-full ${
//           percentage >= 100
//             ? "bg-gradient-to-r from-green-500 to-green-600"
//             : percentage >= 75
//             ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
//             : "bg-gradient-to-r from-red-500 to-red-600"
//         }`}
//       />
//     </div>
//   );
// };

// // DateRangePicker component remains the same as in your original code
// const DateRangePicker = ({ dateRange, setDateRange, onClose }) => {
//   const [startDate, setStartDate] = useState(new Date());
//   const [endDate, setEndDate] = useState(new Date());
//   const [startYear, setStartYear] = useState(new Date().getFullYear());
//   const [endYear, setEndYear] = useState(new Date().getFullYear());

//   useEffect(() => {
//     if (dateRange) {
//       const [startStr, endStr] = dateRange.split(" to ");
//       if (startStr) setStartDate(new Date(startStr));
//       if (endStr) setEndDate(new Date(endStr));
//     }
//   }, [dateRange]);

//   useEffect(() => {
//     setStartYear(startDate.getFullYear());
//   }, [startDate]);

//   useEffect(() => {
//     setEndYear(endDate.getFullYear());
//   }, [endDate]);

//   const formatDate = useCallback((date) => {
//     return date.toLocaleDateString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//     });
//   }, []);

//   const getQuickRanges = useMemo(() => {
//     const today = new Date();
//     const yesterday = new Date(today);
//     yesterday.setDate(yesterday.getDate() - 1);

//     const thisWeekStart = new Date(today);
//     thisWeekStart.setDate(today.getDate() - today.getDay());
//     const thisWeekEnd = new Date(thisWeekStart);
//     thisWeekEnd.setDate(thisWeekStart.getDate() + 6);

//     const lastWeekStart = new Date(thisWeekStart);
//     lastWeekStart.setDate(thisWeekStart.getDate() - 7);
//     const lastWeekEnd = new Date(lastWeekStart);
//     lastWeekEnd.setDate(lastWeekStart.getDate() + 6);

//     const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
//     const thisMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);

//     const lastMonthStart = new Date(
//       today.getFullYear(),
//       today.getMonth() - 1,
//       1
//     );
//     const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

//     return [
//       { label: "Today", start: today, end: today },
//       { label: "Yesterday", start: yesterday, end: yesterday },
//       { label: "This Week", start: thisWeekStart, end: thisWeekEnd },
//       { label: "Last Week", start: lastWeekStart, end: lastWeekEnd },
//       { label: "This Month", start: thisMonthStart, end: thisMonthEnd },
//       { label: "Last Month", start: lastMonthStart, end: lastMonthEnd },
//     ];
//   }, []);

//   const handleQuickRange = useCallback((range) => {
//     setStartDate(range.start);
//     setEndDate(range.end);
//   }, []);

//   const applyDateRange = useCallback(() => {
//     setDateRange(`${formatDate(startDate)} to ${formatDate(endDate)}`);
//     onClose();
//   }, [startDate, endDate, formatDate, setDateRange, onClose]);

//   const clearDateRange = useCallback(() => {
//     setDateRange("");
//     onClose();
//   }, [setDateRange, onClose]);

//   const yearOptions = useMemo(() => {
//     const currentYear = new Date().getFullYear();
//     const years = [];
//     for (let i = currentYear - 10; i <= currentYear + 2; i++) {
//       years.push(i);
//     }
//     return years;
//   }, []);

//   const renderCalendar = useCallback(
//     (date, setDate, year, setYear, isStart = true) => {
//       const month = date.getMonth();
//       const firstDay = new Date(year, month, 1);
//       const lastDay = new Date(year, month + 1, 0);
//       const startingDay = firstDay.getDay();

//       const days = [];
//       for (let i = 0; i < startingDay; i++) {
//         days.push(null);
//       }
//       for (let i = 1; i <= lastDay.getDate(); i++) {
//         days.push(new Date(year, month, i));
//       }

//       const monthNames = [
//         "Jan",
//         "Feb",
//         "Mar",
//         "Apr",
//         "May",
//         "Jun",
//         "Jul",
//         "Aug",
//         "Sep",
//         "Oct",
//         "Nov",
//         "Dec",
//       ];

//       const navigateMonth = (direction) => {
//         const newDate = new Date(date);
//         newDate.setFullYear(year);
//         newDate.setMonth(newDate.getMonth() + direction);
//         setDate(newDate);
//         setYear(newDate.getFullYear());
//       };

//       const handleYearChange = (newYear) => {
//         const newDate = new Date(date);
//         newDate.setFullYear(parseInt(newYear));
//         setDate(newDate);
//         setYear(parseInt(newYear));
//       };

//       return (
//         <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-200">
//           <div className="flex items-center justify-between mb-3 sm:mb-4">
//             <button
//               onClick={() => navigateMonth(-1)}
//               className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               type="button"
//             >
//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M15 19l-7-7 7-7"
//                 />
//               </svg>
//             </button>
//             <div className="flex items-center gap-1 sm:gap-2">
//               <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                 {monthNames[month]}
//               </span>
//               <select
//                 value={year}
//                 onChange={(e) => handleYearChange(e.target.value)}
//                 className="font-semibold text-gray-800 bg-transparent border border-gray-300 rounded px-1.5 sm:px-2 py-1 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-red-500"
//               >
//                 {yearOptions.map((y) => (
//                   <option key={y} value={y}>
//                     {y}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <button
//               onClick={() => navigateMonth(1)}
//               className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               type="button"
//             >
//               <svg
//                 className="w-3 h-3 sm:w-4 sm:h-4"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M9 5l7 7-7 7"
//                 />
//               </svg>
//             </button>
//           </div>

//           <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1.5 sm:mb-2">
//             {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
//               <div
//                 key={day}
//                 className="text-center text-xs font-medium text-gray-500 py-1"
//               >
//                 {day}
//               </div>
//             ))}
//           </div>

//           <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
//             {days.map((day, index) => (
//               <button
//                 key={index}
//                 onClick={() => day && setDate(day)}
//                 disabled={!day}
//                 type="button"
//                 className={`h-6 sm:h-8 text-xs sm:text-sm rounded transition-all ${
//                   day
//                     ? day.toDateString() === date.toDateString()
//                       ? "bg-red-500 text-white shadow-md"
//                       : "hover:bg-gray-100 text-gray-700"
//                     : "text-transparent"
//                 } ${
//                   day && day >= startDate && day <= endDate
//                     ? "bg-red-50 text-red-600"
//                     : ""
//                 }`}
//               >
//                 {day ? day.getDate() : ""}
//               </button>
//             ))}
//           </div>
//         </div>
//       );
//     },
//     [startDate, endDate, yearOptions]
//   );

//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.95 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0, scale: 0.95 }}
//       className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ y: 20 }}
//         animate={{ y: 0 }}
//         className="bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-2xl lg:max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden mx-2 sm:mx-4"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
//           <div>
//             <h3 className="text-lg sm:text-xl font-bold text-gray-800">
//               Select Date Range
//             </h3>
//             <p className="text-gray-600 text-sm sm:text-base mt-1">
//               {formatDate(startDate)} → {formatDate(endDate)}
//             </p>
//           </div>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors p-1 sm:p-2"
//             type="button"
//           >
//             <svg
//               className="w-5 h-5 sm:w-6 sm:h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>

//         <div className="p-3 sm:p-6 overflow-y-auto max-h-[calc(95vh-140px)] sm:max-h-[calc(90vh-140px)]">
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
//             <div className="lg:col-span-1">
//               <h4 className="font-semibold text-gray-800 text-sm sm:text-base mb-3 sm:mb-4">
//                 Quick Ranges
//               </h4>
//               <div className="space-y-1.5 sm:space-y-2">
//                 {getQuickRanges.map((range, index) => (
//                   <button
//                     key={index}
//                     onClick={() => handleQuickRange(range)}
//                     type="button"
//                     className="w-full text-left px-3 sm:px-4 py-2 sm:py-3 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all duration-200"
//                   >
//                     <div className="font-medium text-gray-800 text-sm sm:text-base">
//                       {range.label}
//                     </div>
//                     <div className="text-xs sm:text-sm text-gray-600">
//                       {formatDate(range.start)} - {formatDate(range.end)}
//                     </div>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div className="lg:col-span-2">
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
//                     Start Date
//                   </label>
//                   {renderCalendar(
//                     startDate,
//                     setStartDate,
//                     startYear,
//                     setStartYear,
//                     true
//                   )}
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
//                     End Date
//                   </label>
//                   {renderCalendar(
//                     endDate,
//                     setEndDate,
//                     endYear,
//                     setEndYear,
//                     false
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-between items-center p-4 sm:p-6 border-t border-gray-200 bg-gray-50">
//           <button
//             onClick={clearDateRange}
//             type="button"
//             className="px-4 sm:px-6 py-1.5 sm:py-2 text-gray-600 hover:text-gray-800 font-medium transition-colors text-sm sm:text-base"
//           >
//             Clear
//           </button>
//           <div className="space-x-2 sm:space-x-3">
//             <button
//               onClick={onClose}
//               type="button"
//               className="px-4 sm:px-6 py-1.5 sm:py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors text-sm sm:text-base"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={applyDateRange}
//               type="button"
//               className="px-4 sm:px-6 py-1.5 sm:py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium transition-colors shadow-md text-sm sm:text-base"
//             >
//               Apply Range
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// };

// export default function DSRFormContent({
//   dsrData,
//   setDsrData,
//   setTeamPerformance,
// }) {
//   const [historicalData, setHistoricalData] = useState([]);
//   const [showDSRModal, setShowDSRModal] = useState(false);
//   const [currentFormData, setCurrentFormData] = useState({
//     date: new Date().toISOString().split("T")[0],
//     remarks: "",
//     ...Object.fromEntries(
//       metrics.flatMap((m) => [
//         [`${m.key}_target`, ""],
//         [`${m.key}_achieved`, ""],
//       ])
//     ),
//   });

//   const [lockedTargets, setLockedTargets] = useState(false);
//   const [dateRange, setDateRange] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [asmData, setAsmData] = useState(null);
//   const [error, setError] = useState(null);
//   const [showZmModal, setShowZmModal] = useState(false);
//   const [showDistrictsModal, setShowDistrictsModal] = useState(false);
//   const [showDatePicker, setShowDatePicker] = useState(false);

//   // Calculate achieved metrics count - Memoized
//   const achievedMetricsCount = useMemo(() => {
//     return metrics.filter((metric) => {
//       const achieved = currentFormData[`${metric.key}_achieved`];
//       return achieved && achieved !== "" && achieved !== "0";
//     }).length;
//   }, [currentFormData]);

//   // Load initial ASM data and today's targets - FIXED data transformation
//   useEffect(() => {
//     const loadInitialData = async () => {
//       setIsLoading(true);
//       try {
//         const today = new Date().toISOString().split("T")[0];
//         const data = await fetchAsmTargets(today);
        
//         if (data) {
//           console.log("API Target Data:", data); // Debug log
          
//           // Transform API data to match our component structure
//           const transformedData = {
//             zonalManager: {
//               name: data.asm?.zone_manager?.user 
//                 ? `${data.asm.zone_manager.user.first_name} ${data.asm.zone_manager.user.last_name}`
//                 : "Not Assigned",
//               email: data.asm?.zone_manager?.user?.email || "N/A",
//               phone: "N/A",
//               region: data.asm?.states?.[0]?.name || "N/A",
//               zone: "N/A"
//             },
//             districts: data.asm?.districts?.map(district => ({
//               id: district.id,
//               name: district.name,
//               state: data.asm?.states?.[0]?.name || "N/A",
//               taluks: data.asm?.offices?.map(office => office.name) || []
//             })) || [],
//             dayOpeningTime: "09:00 AM",
//             dayClosingTime: "06:00 PM",
//             // Store metrics data for reference
//             metrics: {
//               application_target: data.application_target,
//               pop_target: data.pop_target,
//               esign_target: data.esign_target,
//               new_taluk_target: data.new_taluk_target,
//               new_live_partners_target: data.new_live_partners_target,
//               activations_target: data.activations_target,
//               calls_target: data.calls_target,
//               sd_collection_target: data.sd_collection_target
//             }
//           };
          
//           setAsmData(transformedData);
          
//           // Populate current form with today's targets
//           const updatedFormData = { ...currentFormData };
//           metrics.forEach((metric) => {
//             const apiKey = apiMetricsMap[metric.key];
//             if (apiKey && data[`${apiKey}_target`] !== undefined) {
//               updatedFormData[`${metric.key}_target`] = data[`${apiKey}_target`].toString();
//             }
//           });
//           setCurrentFormData(updatedFormData);
//         } else {
//           console.log("No target data found for today");
//         }
//         setIsLoading(false);
//       } catch (err) {
//         console.error("Error loading initial data:", err);
//         setError("Failed to load data");
//         setIsLoading(false);
//       }
//     };

//     loadInitialData();
//   }, []);

//   // Load historical data when date range changes - FIXED
//   useEffect(() => {
//     const loadHistoricalData = async () => {
//       let startDate, endDate;

//       if (!dateRange) {
//         // Load default range (last 30 days)
//         endDate = new Date();
//         startDate = new Date();
//         startDate.setDate(startDate.getDate() - 30);
//       } else {
//         // Parse selected date range
//         const [startStr, endStr] = dateRange.split(" to ");
//         if (startStr && endStr) {
//           startDate = new Date(startStr);
//           endDate = new Date(endStr);
//         } else {
//           // Fallback to last 30 days
//           endDate = new Date();
//           startDate = new Date();
//           startDate.setDate(startDate.getDate() - 30);
//         }
//       }

//       const startStr = startDate.toISOString().split("T")[0];
//       const endStr = endDate.toISOString().split("T")[0];
      
//       setIsLoading(true);
//       try {
//         const historyData = await fetchAsmHistory(startStr, endStr);
//         console.log("Historical API Data:", historyData); // Debug log
//         const generatedData = generateHistoricalData(historyData);
//         console.log("Generated Historical Data:", generatedData); // Debug log
//         setHistoricalData(generatedData);
//       } catch (err) {
//         console.error("Error loading historical data:", err);
//         setHistoricalData([]);
//       }
//       setIsLoading(false);
//     };

//     loadHistoricalData();
//   }, [dateRange]);

//   const handleChange = useCallback(
//     (e) => {
//       const { name, value } = e.target;
//       if (lockedTargets && name.endsWith("_target")) return;
//       setCurrentFormData((prev) => ({ ...prev, [name]: value }));
//     },
//     [lockedTargets]
//   );

//   const handleSubmit = useCallback(
//     async (e) => {
//       e.preventDefault();
      
//       if (!lockedTargets) {
//         setLockedTargets(true);
//       } else {
//         setIsLoading(true);
//         try {
//           // Prepare data for API - FIXED field names to match API exactly
//           const submitData = {
//             date: currentFormData.date,
//             application_target: parseFloat(currentFormData.applications_target) || 0,
//             pop_target: parseFloat(currentFormData.pop_target) || 0,
//             esign_target: parseFloat(currentFormData.esign_target) || 0,
//             new_taluk_target: parseFloat(currentFormData.new_taluk_target) || 0,
//             new_live_partners_target: parseFloat(currentFormData.new_live_partners_target) || 0,
//             activations_target: parseFloat(currentFormData.activations_target) || 0,
//             calls_target: parseFloat(currentFormData.calls_target) || 0,
//             sd_collection_target: parseFloat(currentFormData.sd_collection_target) || 0,
//             application_achieve: parseFloat(currentFormData.applications_achieved) || 0,
//             pop_achieve: parseFloat(currentFormData.pop_achieved) || 0,
//             esign_achieve: parseFloat(currentFormData.esign_achieved) || 0,
//             new_taluk_achieve: parseFloat(currentFormData.new_taluk_achieved) || 0,
//             new_live_partners_achieve: parseFloat(currentFormData.new_live_partners_achieved) || 0,
//             activations_achieve: parseFloat(currentFormData.activations_achieved) || 0,
//             calls_achieve: parseFloat(currentFormData.calls_achieved) || 0,
//             sd_collection_achieve: parseFloat(currentFormData.sd_collection_achieved) || 0,
//           };

//           console.log("Submitting data:", submitData); // Debug log
//           const result = await setAsmTargets(submitData);
//           console.log("Submission result:", result); // Debug log
          
//           // Reset form
//           setCurrentFormData({
//             date: new Date().toISOString().split("T")[0],
//             remarks: "",
//             ...Object.fromEntries(
//               metrics.flatMap((m) => [
//                 [`${m.key}_target`, ""],
//                 [`${m.key}_achieved`, ""],
//               ])
//             ),
//           });
//           setLockedTargets(false);
//           setShowDSRModal(false);
          
//           // Reload historical data to include new entry
//           const today = new Date();
//           const startDate = new Date();
//           startDate.setDate(today.getDate() - 30);
//           const historyData = await fetchAsmHistory(
//             startDate.toISOString().split("T")[0],
//             today.toISOString().split("T")[0]
//           );
//           const generatedData = generateHistoricalData(historyData);
//           setHistoricalData(generatedData);
          
//           alert("✅ DSR submitted successfully!");
//         } catch (err) {
//           setError("Failed to submit DSR. Please try again.");
//           console.error("Submission error:", err);
//         }
//         setIsLoading(false);
//       }
//     },
//     [lockedTargets, currentFormData]
//   );

//   const handleApplyTargets = useCallback(async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const today = new Date().toISOString().split("T")[0];
//       const data = await fetchAsmTargets(today);
      
//       if (data) {
//         const updatedFormData = { ...currentFormData };

//         // Map API metrics to form fields - FIXED mapping
//         metrics.forEach((metric) => {
//           const apiKey = apiMetricsMap[metric.key];
//           if (apiKey && data[`${apiKey}_target`] !== undefined) {
//             updatedFormData[`${metric.key}_target`] = data[`${apiKey}_target`].toString();
//           }
//         });

//         setCurrentFormData(updatedFormData);
//         alert("Targets applied successfully from zonal manager!");
//       } else {
//         setError("No target data available from zonal manager");
//       }
//     } catch (err) {
//       setError("Failed to load targets from zonal manager");
//       console.error("Error applying targets:", err);
//     }
//     setIsLoading(false);
//   }, [currentFormData]);

//   const handleOpenDSRForm = useCallback(() => {
//     setCurrentFormData({
//       date: new Date().toISOString().split("T")[0],
//       remarks: "",
//       ...Object.fromEntries(
//         metrics.flatMap((m) => [
//           [`${m.key}_target`, ""],
//           [`${m.key}_achieved`, ""],
//         ])
//       ),
//     });
//     setLockedTargets(false);
//     setShowDSRModal(true);
//   }, []);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.08 },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 10 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.3, ease: "easeOut" },
//     },
//   };

//   // Utility function to calculate percentage
//   const calculatePercentage = (target, achieved) => {
//     const numTarget = parseFloat(target) || 0;
//     const numAchieved = parseFloat(achieved) || 0;
//     return numTarget > 0 ? Math.min(100, Math.round((numAchieved / numTarget) * 100)) : 0;
//   };

//   if (isLoading && !asmData) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-red-500 mx-auto mb-3 sm:mb-4"></div>
//           <p className="text-gray-600 text-sm sm:text-base">Loading data...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <motion.div
//       className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6"
//       variants={containerVariants}
//       initial="hidden"
//       animate="visible"
//     >
//       {/* Header Section */}
//       <motion.div
//         variants={itemVariants}
//         className="bg-gradient-to-r from-red-50 to-indigo-50 rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
//       >
//         <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
//           <div className="mb-4 md:mb-0">
//             <motion.h1
//               className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-3"
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 0.1 }}
//             >
//               Daily Sales{" "}
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
//                 Report
//                 <motion.span
//                   className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
//                   initial={{ scaleX: 0 }}
//                   animate={{ scaleX: 1 }}
//                   transition={{ delay: 0.3, duration: 0.8 }}
//                 />
//               </span>
//             </motion.h1>
//             <p className="text-gray-600 text-sm sm:text-base">
//               Track and view your daily performance reports
//               {asmData?.zonalManager?.name &&
//                 ` | Targets set by: ${asmData.zonalManager.name}`}
//             </p>
//           </div>
//           <motion.button
//             onClick={handleOpenDSRForm}
//             whileHover={{ scale: 1.02 }}
//             whileTap={{ scale: 0.98 }}
//             className="w-full md:w-auto bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all text-sm sm:text-base"
//           >
//             📝 Fill DSR Form
//           </motion.button>
//         </div>

//         <motion.div
//           className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
//           variants={containerVariants}
//         >
//           <motion.div variants={itemVariants}>
//             <SummaryCard
//               label="Zonal Manager"
//               value={asmData?.zonalManager?.name || "Not Assigned"}
//               color="red"
//               icon="👨‍💼"
//               subLabel={
//                 asmData?.zonalManager?.region
//                   ? `Region: ${asmData.zonalManager.region}`
//                   : "Click to view"
//               }
//               onClick={() => setShowZmModal(true)}
//               clickable={true}
//             />
//           </motion.div>
//           <motion.div variants={itemVariants}>
//             <SummaryCard
//               label="Total Districts"
//               value={asmData?.districts?.length || 0}
//               color="red"
//               icon="🗺️"
//               subLabel="Click to view districts"
//               onClick={() => setShowDistrictsModal(true)}
//               clickable={true}
//             />
//           </motion.div>
//           <motion.div variants={itemVariants}>
//             <SummaryCard
//               label="Day Opening"
//               value={asmData?.dayOpeningTime || "09:00 AM"}
//               color="amber"
//               icon="🌅"
//               subLabel="Target set time"
//             />
//           </motion.div>
//           <motion.div variants={itemVariants}>
//             <SummaryCard
//               label="Day Closing"
//               value={asmData?.dayClosingTime || "06:00 PM"}
//               color="purple"
//               icon="🌆"
//               subLabel="Report submit time"
//             />
//           </motion.div>
//           <motion.div
//             variants={itemVariants}
//             className="xs:col-span-2 sm:col-span-1"
//           >
//             <SummaryCard
//               label="Overall Metrics"
//               value={`${achievedMetricsCount}/${metrics.length}`}
//               color="purple"
//               icon="📊"
//               subLabel="Metrics achieved"
//             />
//           </motion.div>
//         </motion.div>
//       </motion.div>

//       {/* Date Range Filter */}
//       <motion.div
//         variants={itemVariants}
//         className="bg-white rounded-lg sm:rounded-xl shadow-lg p-3 sm:p-4 md:p-6 border border-gray-100"
//       >
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
//           <div className="w-full sm:w-auto">
//             <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-1">
//               📅 Date Range Filter
//             </h2>
//             <p className="text-gray-600 text-xs sm:text-sm">
//               View records for specific date ranges
//             </p>
//           </div>

//           <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
//             <div className="w-full sm:w-auto">
//               <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2 text-xs sm:text-sm">
//                 Selected Range
//               </label>
//               <div className="flex gap-2">
//                 <button
//                   onClick={() => setShowDatePicker(true)}
//                   className="w-full sm:w-48 md:w-64 border border-gray-300 rounded-lg px-3 sm:px-4 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-left bg-white hover:bg-gray-50 text-xs sm:text-sm"
//                 >
//                   {dateRange || "Select date range..."}
//                 </button>
//               </div>
//             </div>

//             <div className="w-full sm:w-auto flex items-end">
//               <motion.button
//                 type="button"
//                 onClick={() => setDateRange("")}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 px-3 sm:px-4 rounded-lg transition-all text-xs sm:text-sm"
//               >
//                 Clear Filter
//               </motion.button>
//             </div>
//           </div>
//         </div>
//       </motion.div>

//       {/* Monthly Data Table - FIXED data mapping */}
//       <motion.div
//         variants={itemVariants}
//         className="bg-white rounded-lg sm:rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
//       >
//         <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">
//           📊 Monthly DSR History ({historicalData.length} records)
//         </h2>

//         {historicalData.length === 0 ? (
//           <div className="text-center py-8 sm:py-12">
//             <p className="text-gray-500 text-sm sm:text-lg">
//               No monthly records found for the selected date range
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto -mx-2 sm:-mx-0">
//             <div className="min-w-full inline-block align-middle">
//               <div className="overflow-hidden">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead>
//                     <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
//                       <Th>Month</Th>
//                       <Th>Remarks</Th>
//                       {metrics.map((metric) => (
//                         <th
//                           key={metric.key}
//                           className="px-2 sm:px-3 py-3 text-center"
//                         >
//                           <div className="flex flex-col items-center">
//                             <span className="text-xs font-semibold text-gray-700 uppercase tracking-wider">
//                               {metric.label}
//                             </span>
//                             <div className="flex justify-between w-full mt-1 sm:mt-2 px-1 sm:px-2">
//                               <span className="text-xs text-gray-500">T</span>
//                               <span className="text-xs text-gray-500">A</span>
//                             </div>
//                           </div>
//                         </th>
//                       ))}
//                       <Th className="text-center">Overall</Th>
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-gray-200">
//                     {historicalData.map((entry, index) => {
//                       const totalTargets = metrics.reduce(
//                         (sum, m) =>
//                           sum + (Number(entry[`${m.key}_target`]) || 0),
//                         0
//                       );
//                       const totalAchieved = metrics.reduce(
//                         (sum, m) =>
//                           sum + (Number(entry[`${m.key}_achieved`]) || 0),
//                         0
//                       );
//                       const overallPercentage = calculatePercentage(totalTargets, totalAchieved);

//                       return (
//                         <motion.tr
//                           key={index}
//                           initial={{ opacity: 0, y: 20 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           transition={{ delay: index * 0.05 }}
//                           className="hover:bg-gray-50 transition-colors"
//                         >
//                           <td className="px-2 sm:px-3 py-3 whitespace-nowrap">
//                             <div>
//                               <span className="font-semibold text-gray-800 text-sm sm:text-base">
//                                 {entry.date.split(" ")[0]}
//                               </span>
//                               <div className="text-xs text-gray-500">
//                                 {entry.date.split(" ")[1]}
//                               </div>
//                             </div>
//                           </td>
//                           <td className="px-2 sm:px-3 py-3 max-w-[120px] sm:max-w-none">
//                             <span className="text-xs sm:text-sm text-gray-600 truncate block">
//                               {entry.remarks}
//                             </span>
//                           </td>
//                           {metrics.map((metric) => {
//                             const target = entry[`${metric.key}_target`] || 0;
//                             const achieved = entry[`${metric.key}_achieved`] || 0;
//                             const percentage = calculatePercentage(target, achieved);

//                             return (
//                               <td
//                                 key={metric.key}
//                                 className="px-1 sm:px-2 py-3"
//                               >
//                                 <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
//                                   <div className="flex justify-between w-full text-xs px-1">
//                                     <span className="font-bold text-gray-800 bg-gray-100 px-1 py-0.5 rounded text-xs">
//                                       {target}
//                                     </span>
//                                     <span className="font-bold text-gray-800 bg-gray-100 px-1 py-0.5 rounded text-xs">
//                                       {achieved}
//                                     </span>
//                                   </div>
//                                   <div className="w-full px-1">
//                                     <PerformanceBar
//                                       target={target}
//                                       achieved={achieved}
//                                     />
//                                   </div>
//                                   <span
//                                     className={`text-xs font-bold px-1.5 py-0.5 rounded ${
//                                       percentage >= 100
//                                         ? "bg-green-100 text-green-800"
//                                         : percentage >= 75
//                                         ? "bg-yellow-100 text-yellow-800"
//                                         : "bg-red-100 text-red-800"
//                                     }`}
//                                   >
//                                     {percentage}%
//                                   </span>
//                                 </div>
//                               </td>
//                             );
//                           })}
//                           <td className="px-2 sm:px-3 py-3 text-center">
//                             <div className="flex flex-col items-center space-y-1.5 sm:space-y-2">
//                               <div className="text-center">
//                                 <span className="text-sm sm:text-base font-bold text-gray-800">
//                                   {overallPercentage}%
//                                 </span>
//                                 <div className="text-xs text-gray-600 mt-0.5">
//                                   {totalAchieved} / {totalTargets}
//                                 </div>
//                               </div>
//                               <div className="w-16 sm:w-20">
//                                 <PerformanceBar
//                                   target={totalTargets}
//                                   achieved={totalAchieved}
//                                 />
//                               </div>
//                               <span
//                                 className={`text-xs font-bold px-1.5 py-0.5 rounded ${
//                                   overallPercentage >= 100
//                                     ? "bg-green-100 text-green-800"
//                                     : overallPercentage >= 75
//                                     ? "bg-yellow-100 text-yellow-800"
//                                     : "bg-red-100 text-red-800"
//                                 }`}
//                               >
//                                 Overall
//                               </span>
//                             </div>
//                           </td>
//                         </motion.tr>
//                       );
//                     })}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}
//       </motion.div>

//       {/* Date Range Picker Modal */}
//       <AnimatePresence>
//         {showDatePicker && (
//           <DateRangePicker
//             dateRange={dateRange}
//             setDateRange={setDateRange}
//             onClose={() => setShowDatePicker(false)}
//           />
//         )}
//       </AnimatePresence>

//       {/* DSR Form Modal */}
//       <AnimatePresence>
//         {showDSRModal && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
//             onClick={() => setShowDSRModal(false)}
//           >
//             <motion.div
//               initial={{ scale: 0.95, opacity: 0, y: 20 }}
//               animate={{ scale: 1, opacity: 1, y: 0 }}
//               exit={{ scale: 0.95, opacity: 0, y: 20 }}
//               transition={{ duration: 0.2, ease: "easeOut" }}
//               className="bg-white rounded-lg sm:rounded-xl shadow-2xl w-full max-w-xs sm:max-w-2xl md:max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden border border-gray-200 mx-2 sm:mx-4"
//               onClick={(e) => e.stopPropagation()}
//             >
//               <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-indigo-50">
//                 <div>
//                   <h3 className="text-lg sm:text-xl font-bold text-gray-800">
//                     📝 DSR Entry Form
//                   </h3>
//                   <p className="text-gray-600 text-xs sm:text-sm mt-1">
//                     Fill your daily sales report for {currentFormData.date}
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => setShowDSRModal(false)}
//                   className="text-gray-400 hover:text-gray-600 transition-colors p-1"
//                   type="button"
//                 >
//                   <svg
//                     className="w-5 h-5 sm:w-6 sm:h-6"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth={2}
//                       d="M6 18L18 6M6 6l12 12"
//                     />
//                   </svg>
//                 </button>
//               </div>

//               <div className="p-3 sm:p-4 md:p-6 overflow-y-auto max-h-[calc(95vh-120px)] sm:max-h-[calc(90vh-140px)]">
//                 <form
//                   className="space-y-4 sm:space-y-6"
//                   onSubmit={handleSubmit}
//                 >
//                   {/* Date + Remarks */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
//                         Report Date
//                       </label>
//                       <input
//                         type="date"
//                         name="date"
//                         value={currentFormData.date}
//                         onChange={handleChange}
//                         className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm sm:text-base"
//                         required
//                         disabled={lockedTargets}
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1.5 sm:mb-2">
//                         Remarks & Notes
//                       </label>
//                       <input
//                         type="text"
//                         name="remarks"
//                         value={currentFormData.remarks}
//                         onChange={handleChange}
//                         className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm sm:text-base"
//                         placeholder="Add notes or comments..."
//                       />
//                     </div>
//                   </div>

//                   {/* Apply Targets Button */}
//                   <div className="flex justify-end">
//                     <motion.button
//                       type="button"
//                       onClick={handleApplyTargets}
//                       disabled={isLoading || lockedTargets}
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium py-2 px-4 sm:px-6 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
//                     >
//                       {isLoading ? "Loading..." : "Apply Zonal Manager Targets"}
//                     </motion.button>
//                   </div>

//                   {error && (
//                     <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded-lg text-sm">
//                       {error}
//                     </div>
//                   )}

//                   {/* Metrics Table */}
//                   <div className="overflow-x-auto -mx-2 sm:-mx-0">
//                     <div className="min-w-full inline-block align-middle">
//                       <div className="overflow-hidden">
//                         <table className="min-w-full border-collapse">
//                           <thead>
//                             <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
//                               <Th>Metric</Th>
//                               <Th className="text-center">ZM Target</Th>
//                               <Th className="text-center">Your Target</Th>
//                               <Th className="text-center">Achieved</Th>
//                               <Th className="text-center">Progress</Th>
//                             </tr>
//                           </thead>
//                           <tbody className="divide-y divide-gray-200">
//                             {metrics.map((metric) => {
//                               const target =
//                                 currentFormData[`${metric.key}_target`];
//                               const achieved =
//                                 currentFormData[`${metric.key}_achieved`];
//                               const apiKey = apiMetricsMap[metric.key];
//                               const zmTarget = asmData?.metrics?.[`${apiKey}_target`];
//                               const percentage = calculatePercentage(
//                                 target,
//                                 achieved
//                               );

//                               return (
//                                 <tr
//                                   key={metric.key}
//                                   className="hover:bg-gray-50 transition-colors"
//                                 >
//                                   <td className="px-2 sm:px-3 py-3 whitespace-nowrap">
//                                     <div className="flex items-center">
//                                       <span className="mr-2 text-lg sm:text-xl">
//                                         {metric.icon}
//                                       </span>
//                                       <span className="text-xs sm:text-sm font-medium text-gray-700">
//                                         {metric.label}
//                                       </span>
//                                     </div>
//                                   </td>
//                                   <td className="px-2 sm:px-3 py-3 text-center">
//                                     <span
//                                       className={`font-medium text-xs sm:text-sm ${
//                                         zmTarget !== undefined
//                                           ? "text-green-600"
//                                           : "text-gray-400"
//                                       }`}
//                                     >
//                                       {zmTarget !== undefined
//                                         ? zmTarget
//                                         : "N/A"}
//                                     </span>
//                                   </td>
//                                   <td className="px-2 sm:px-3 py-3">
//                                     <Input
//                                       type="number"
//                                       name={`${metric.key}_target`}
//                                       value={target}
//                                       onChange={handleChange}
//                                       disabled={lockedTargets}
//                                       placeholder={
//                                         zmTarget !== undefined
//                                           ? zmTarget.toString()
//                                           : "0"
//                                       }
//                                     />
//                                   </td>
//                                   <td className="px-2 sm:px-3 py-3">
//                                     <Input
//                                       type="number"
//                                       name={`${metric.key}_achieved`}
//                                       value={achieved}
//                                       onChange={handleChange}
//                                       disabled={!lockedTargets}
//                                     />
//                                   </td>
//                                   <td className="px-2 sm:px-3 py-3">
//                                     {target && achieved && (
//                                       <div className="flex items-center justify-center space-x-2">
//                                         <div className="w-16 sm:w-20">
//                                           <PerformanceBar
//                                             target={parseFloat(target)}
//                                             achieved={parseFloat(achieved)}
//                                           />
//                                         </div>
//                                         <span
//                                           className={`text-xs font-medium px-1.5 py-0.5 rounded ${
//                                             percentage >= 100
//                                               ? "bg-green-100 text-green-800"
//                                               : percentage >= 75
//                                               ? "bg-yellow-100 text-yellow-800"
//                                               : "bg-red-100 text-red-800"
//                                           }`}
//                                         >
//                                           {percentage}%
//                                         </span>
//                                       </div>
//                                     )}
//                                   </td>
//                                 </tr>
//                               );
//                             })}
//                           </tbody>
//                         </table>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Form Actions */}
//                   <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-3 sm:pt-4 border-t gap-3 sm:gap-0">
//                     <div className="flex items-center space-x-2 sm:space-x-4">
//                       <span
//                         className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-medium ${
//                           lockedTargets
//                             ? "bg-red-100 text-red-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}
//                       >
//                         {lockedTargets
//                           ? "Targets Locked 🔒"
//                           : "Editing Targets ✏️"}
//                       </span>
//                       <span className="text-xs sm:text-sm text-gray-600">
//                         Metrics filled: {achievedMetricsCount}/{metrics.length}
//                       </span>
//                     </div>

//                     <motion.button
//                       type="submit"
//                       whileHover={{ scale: 1.02 }}
//                       whileTap={{ scale: 0.98 }}
//                       disabled={isLoading}
//                       className="w-full sm:w-auto bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-medium py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
//                     >
//                       {isLoading ? "Submitting..." : lockedTargets ? "Submit DSR" : "Lock Targets"}
//                     </motion.button>
//                   </div>
//                 </form>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}

//         {/* Zonal Manager Modal */}
//         {showZmModal && (
//           <Modal
//             onClose={() => setShowZmModal(false)}
//             title="Zonal Manager Details"
//           >
//             {asmData?.zonalManager ? (
//               <div className="space-y-3 sm:space-y-4">
//                 <div className="flex items-center space-x-3 sm:space-x-4">
//                   <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-lg sm:text-2xl font-bold">
//                     {asmData.zonalManager.name
//                       .split(" ")
//                       .map((n) => n[0])
//                       .join("")}
//                   </div>
//                   <div>
//                     <h3 className="text-lg sm:text-xl font-bold text-gray-800">
//                       {asmData.zonalManager.name}
//                     </h3>
//                     <p className="text-gray-600 text-sm sm:text-base">
//                       {asmData.zonalManager.region} Region
//                     </p>
//                   </div>
//                 </div>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
//                   <div>
//                     <span className="font-medium text-gray-700">Email:</span>
//                     <p className="text-gray-600 text-sm sm:text-base">
//                       {asmData.zonalManager.email}
//                     </p>
//                   </div>
//                   <div>
//                     <span className="font-medium text-gray-700">Phone:</span>
//                     <p className="text-gray-600 text-sm sm:text-base">
//                       {asmData.zonalManager.phone}
//                     </p>
//                   </div>
//                   <div>
//                     <span className="font-medium text-gray-700">Region:</span>
//                     <p className="text-gray-600 text-sm sm:text-base">
//                       {asmData.zonalManager.region}
//                     </p>
//                   </div>
//                   <div>
//                     <span className="font-medium text-gray-700">Zone:</span>
//                     <p className="text-gray-600 text-sm sm:text-base">
//                       {asmData.zonalManager.zone}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <p className="text-gray-600 text-sm sm:text-base">
//                 No zonal manager assigned
//               </p>
//             )}
//           </Modal>
//         )}

//         {/* Districts Modal */}
//         {showDistrictsModal && (
//           <Modal
//             onClose={() => setShowDistrictsModal(false)}
//             title="Assigned Districts"
//           >
//             {asmData?.districts && asmData.districts.length > 0 ? (
//               <div className="space-y-3 sm:space-y-4">
//                 <p className="text-gray-600 text-sm sm:text-base">
//                   Total Districts: {asmData.districts.length}
//                 </p>
//                 <div className="grid gap-2 sm:gap-3 max-h-64 sm:max-h-96 overflow-y-auto">
//                   {asmData.districts.map((district) => (
//                     <div
//                       key={district.id}
//                       className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//                     >
//                       <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
//                         {district.name}
//                       </h4>
//                       <p className="text-gray-600 text-xs sm:text-sm">
//                         State: {district.state}
//                       </p>
//                       <div className="mt-1 sm:mt-2">
//                         <span className="text-xs sm:text-sm font-medium text-gray-700">
//                           Taluks:
//                         </span>
//                         <div className="flex flex-wrap gap-1 mt-0.5 sm:mt-1">
//                           {district.taluks.map((taluk, index) => (
//                             <span
//                               key={index}
//                               className="px-1.5 py-0.5 bg-gray-100 text-gray-700 rounded text-xs"
//                             >
//                               {taluk}
//                             </span>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ) : (
//               <p className="text-gray-600 text-sm sm:text-base">
//                 No districts assigned
//               </p>
//             )}
//           </Modal>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }

// // Modal Component
// function Modal({ onClose, title, children }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 bg-white/20 backdrop-blur-sm flex items-center justify-center z-50 p-2 sm:p-4"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ scale: 0.95, opacity: 0, y: 20 }}
//         animate={{ scale: 1, opacity: 1, y: 0 }}
//         exit={{ scale: 0.95, opacity: 0, y: 20 }}
//         transition={{ duration: 0.2, ease: "easeOut" }}
//         className="bg-white rounded-lg sm:rounded-xl shadow-2xl w-full max-w-xs sm:max-w-md max-h-[95vh] overflow-hidden border border-gray-200 mx-2 sm:mx-4"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-indigo-50">
//           <h3 className="text-base sm:text-lg font-semibold text-gray-800">
//             {title}
//           </h3>
//           <button
//             onClick={onClose}
//             className="text-gray-400 hover:text-gray-600 transition-colors p-1"
//             type="button"
//           >
//             <svg
//               className="w-5 h-5 sm:w-6 sm:h-6"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             </svg>
//           </button>
//         </div>
//         <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(95vh-80px)]">
//           {children}
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// // Summary Card Component
// function SummaryCard({
//   label,
//   value,
//   color,
//   icon,
//   subLabel,
//   onClick,
//   clickable = false,
// }) {
//   const colorClasses = {
//     red: "from-red-50 to-red-100 border-red-200",
//     purple: "from-purple-50 to-purple-100 border-purple-200",
//     amber: "from-amber-50 to-amber-100 border-amber-200",
//   };

//   return (
//     <motion.div
//       whileHover={{ y: -2, scale: 1.01, transition: { duration: 0.2 } }}
//       whileTap={clickable ? { scale: 0.98 } : {}}
//       onClick={clickable ? onClick : undefined}
//       className={`bg-gradient-to-br ${
//         colorClasses[color]
//       } border rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-sm ${
//         clickable
//           ? "cursor-pointer hover:shadow-md transition-all duration-200"
//           : ""
//       }`}
//     >
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
//             {label}
//           </p>
//           <p className="text-xl sm:text-2xl font-bold text-gray-800 mt-0.5 sm:mt-1">
//             {value}
//           </p>
//           {subLabel && (
//             <p className="text-xs text-gray-500 mt-0.5 sm:mt-1">{subLabel}</p>
//           )}
//         </div>
//         <span className="text-xl sm:text-2xl">{icon}</span>
//       </div>
//     </motion.div>
//   );
// }

// // Table Header Component
// function Th({ children, className = "" }) {
//   return (
//     <th
//       className={`px-2 sm:px-3 py-3 text-xs font-semibold text-gray-700 uppercase tracking-wider ${className}`}
//     >
//       {children}
//     </th>
//   );
// }

// // Input Component
// function Input({ type, name, value, onChange, disabled, placeholder }) {
//   return (
//     <motion.input
//       whileFocus={{ scale: 1.01 }}
//       type={type}
//       name={name}
//       value={value}
//       onChange={onChange}
//       min="0"
//       disabled={disabled}
//       placeholder={placeholder || "0"}
//       className="w-full border border-gray-300 rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-center focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed text-sm sm:text-base"
//     />
//   );
// }