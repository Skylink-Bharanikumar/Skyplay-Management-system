import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// TM-specific metrics
const tmMetrics = [
  {
    key: "check_start_of_day",
    label: "Check Start-of-Day Checklist",
    description: "Complete daily startup procedures and system checks",
    unit: "completed",
    color: "red"
  },
  {
    key: "monitor_network",
    label: "Monitor Network & Review Tickets",
    description: "Monitor network performance and review support tickets",
    unit: "monitored",
    color: "green"
  },
  {
    key: "log_issues",
    label: "Log Issues & Notify ASM/Partners",
    description: "Document issues and notify relevant stakeholders",
    unit: "issues",
    color: "orange"
  },
  {
    key: "update_documentation",
    label: "Update Documentation & Mark Task Complete",
    description: "Maintain documentation and close completed tasks",
    unit: "updated",
    color: "purple"
  },
  {
    key: "technical_support",
    label: "Technical Support Resolution",
    description: "Resolve technical support requests",
    unit: "resolved",
    color: "red"
  },
  {
    key: "system_maintenance",
    label: "System Maintenance Tasks",
    description: "Complete scheduled system maintenance",
    unit: "tasks",
    color: "indigo"
  },
  {
    key: "compliance_checks",
    label: "Compliance & Security Checks",
    description: "Perform compliance and security verifications",
    unit: "checks",
    color: "yellow"
  }
];

// Mock data for TM
const mockTMData = {
  technicalManager: {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@company.com",
    phone: "+91-9876543210",
    region: "South Zone",
    employeeId: "TM00234",
    specialization: "Network Infrastructure"
  },
  teamMembers: [
    {
      id: 1,
      name: "Arun Sharma",
      role: "ASM",
      district: "Bangalore Urban",
      state: "Karnataka",
      specialization: "Field Operations",
      status: "active",
      email: "arun.sharma@company.com"
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "CSE",
      district: "Bangalore Rural",
      state: "Karnataka",
      specialization: "Customer Support",
      status: "active",
      email: "priya.patel@company.com"
    },
    {
      id: 3,
      name: "Suresh Reddy",
      role: "ASM",
      district: "Chennai",
      state: "Tamil Nadu",
      specialization: "Technical Deployment",
      status: "active",
      email: "suresh.reddy@company.com"
    },
    {
      id: 4,
      name: "Anita Desai",
      role: "CSE",
      district: "Hyderabad",
      state: "Telangana",
      specialization: "System Maintenance",
      status: "inactive",
      email: "anita.desai@company.com"
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "CSE",
      district: "Mumbai",
      state: "Maharashtra",
      specialization: "Network Monitoring",
      status: "active",
      email: "vikram.singh@company.com"
    }
  ],
  historicalData: [
    {
      id: 1,
      date: "2024-01-15",
      teamMemberId: 1,
      teamMemberName: "Arun Sharma",
      role: "ASM",
      check_start_of_day_target: 5,
      check_start_of_day_achieved: 4,
      monitor_network_target: 8,
      monitor_network_achieved: 8,
      log_issues_target: 3,
      log_issues_achieved: 2,
      update_documentation_target: 10,
      update_documentation_achieved: 9,
      technical_support_target: 6,
      technical_support_achieved: 5,
      system_maintenance_target: 4,
      system_maintenance_achieved: 4,
      compliance_checks_target: 7,
      compliance_checks_achieved: 6,
      remarks: "Good network monitoring performance"
    },
    {
      id: 2,
      date: "2024-01-15",
      teamMemberId: 2,
      teamMemberName: "Priya Patel",
      role: "CSE",
      check_start_of_day_target: 5,
      check_start_of_day_achieved: 5,
      monitor_network_target: 6,
      monitor_network_achieved: 6,
      log_issues_target: 4,
      log_issues_achieved: 3,
      update_documentation_target: 8,
      update_documentation_achieved: 7,
      technical_support_target: 7,
      technical_support_achieved: 6,
      system_maintenance_target: 3,
      system_maintenance_achieved: 3,
      compliance_checks_target: 5,
      compliance_checks_achieved: 4,
      remarks: "Excellent start-of-day checklist completion"
    }
  ],
  totalTeamMembers: 5,
  activeTeamMembers: 4,
  dayOpeningTime: "08:00 AM",
  dayClosingTime: "05:00 PM"
};

// Mock API function (to be replaced with actual API later)
const fetchTechnicalManagerData = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockTMData;
};

const submitOrUpdateTargetsToTeam = async (teamMemberId, targetsData) => {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500));
  console.log("Targets submitted:", { teamMemberId, targetsData });
  return { success: true, message: "Targets assigned successfully" };
};

// Helper functions
const getQuickSelectDates = (option) => {
  const today = new Date();
  const start = new Date();
  
  switch (option) {
    case "today":
      return { start: today.toISOString().split("T")[0], end: today.toISOString().split("T")[0] };
    case "yesterday":
      start.setDate(today.getDate() - 1);
      return { start: start.toISOString().split("T")[0], end: start.toISOString().split("T")[0] };
    case "thisWeek":
      start.setDate(today.getDate() - today.getDay());
      return { start: start.toISOString().split("T")[0], end: today.toISOString().split("T")[0] };
    case "lastWeek":
      start.setDate(today.getDate() - today.getDay() - 7);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      return { start: start.toISOString().split("T")[0], end: end.toISOString().split("T")[0] };
    case "thisMonth":
      start.setDate(1);
      return { start: start.toISOString().split("T")[0], end: today.toISOString().split("T")[0] };
    default:
      return { start: "", end: "" };
  }
};

// Components
const DateRangePicker = ({ startDate, endDate, onStartDateChange, onEndDateChange, onQuickSelect, onClose }) => {
  const quickSelectOptions = [
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "This Week", value: "thisWeek" },
    { label: "Last Week", value: "lastWeek" },
    { label: "This Month", value: "thisMonth" }
  ];

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-xl shadow-2xl z-50 p-4 sm:p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-gray-800">Select Date Range</h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          ✕
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-medium text-gray-700 mb-3">Quick Select</h4>
          <div className="space-y-2">
            {quickSelectOptions.map(option => (
              <button
                key={option.value}
                onClick={() => onQuickSelect(option.value)}
                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-medium text-gray-700 mb-3">Custom Range</h4>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => onStartDateChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => onEndDateChange(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryCard = ({ label, value, color = "red", icon, subLabel, onClick, clickable = false }) => {
  const colorClasses = {
    red: "bg-red-500",
    green: "bg-green-500",
    blue: "bg-red-500",
    yellow: "bg-yellow-500",
    purple: "bg-purple-500",
    indigo: "bg-indigo-500"
  };

  return (
    <motion.div
      whileHover={clickable ? { scale: 1.02 } : {}}
      whileTap={clickable ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`bg-white rounded-xl shadow-lg p-4 border border-gray-100 ${
        clickable ? "cursor-pointer hover:shadow-xl transition-all" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
          {subLabel && <p className="text-gray-500 text-xs mt-1">{subLabel}</p>}
        </div>
        <div className={`w-12 h-12 ${colorClasses[color]} rounded-full flex items-center justify-center text-white text-xl`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

const PerformanceBar = ({ target, achieved, color = "red", label }) => {
  const percentage = target > 0 ? (achieved / target) * 100 : 0;
  const colorClasses = {
    red: "bg-red-500",
    green: "bg-green-500",
    orange: "bg-orange-500",
    purple: "bg-purple-500",
    red: "bg-red-500",
    indigo: "bg-indigo-500",
    yellow: "bg-yellow-500"
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-700">{label}</span>
        <span className="text-gray-600">
          {achieved}/{target} ({Math.round(percentage)}%)
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${colorClasses[color]} transition-all duration-500`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  );
};

const Modal = ({ onClose, title, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </motion.div>
    </motion.div>
  );
};

const TMTargetModal = ({
  show,
  onClose,
  formData,
  isLoading,
  teamMembers,
  metrics,
  setMetricsCount,
  onChange,
  onSubmit,
  error,
  historicalData,
  successMessage
}) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Assign Technical Targets</h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 transition-colors text-xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={onSubmit} className="p-6 space-y-6">
              {/* Team Member Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Team Member *
                </label>
                <select
                  name="selectedTeamMember"
                  value={formData.selectedTeamMember}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  required
                >
                  <option value="">Choose ASM or CSE</option>
                  {teamMembers.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name} - {member.role} ({member.district})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                  required
                />
              </div>

              {/* Technical Targets Grid */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">Technical Targets</h3>
                  <span className="text-sm text-gray-600">
                    {setMetricsCount} of {metrics.length} metrics set
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {metrics.map((metric) => (
                    <div key={metric.key} className="border border-gray-200 rounded-xl p-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {metric.label}
                      </label>
                      <p className="text-xs text-gray-500 mb-3">{metric.description}</p>
                      <input
                        type="number"
                        name={`${metric.key}_target`}
                        value={formData[`${metric.key}_target`]}
                        onChange={onChange}
                        placeholder={`Enter target (${metric.unit})`}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        min="0"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Remarks
                </label>
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={onChange}
                  placeholder="Add any additional instructions or notes..."
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm resize-none"
                />
              </div>

              {/* Notifications Info */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start space-x-3">
                  <div className="text-red-600 text-lg">🔔</div>
                  <div>
                    <h4 className="font-medium text-red-800">Automatic Notifications</h4>
                    <p className="text-red-700 text-sm mt-1">
                      System will automatically send notification to the selected team member with their assigned targets and instructions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Error/Success Messages */}
              {error && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}
              
              {successMessage && (
                <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
                  {successMessage}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-all text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg shadow-lg transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Assigning Targets..." : "Assign Targets & Notify"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PerformanceHistoryTable = ({ filteredData, metrics, itemVariants, showAchievementData }) => {
  if (filteredData.length === 0) {
    return (
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-8 text-center border border-gray-100"
      >
        <div className="text-gray-400 text-6xl mb-4">📊</div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No Technical Data Found</h3>
        <p className="text-gray-500 text-sm">
          {showAchievementData 
            ? "No technical performance records match your current filters."
            : "Assign targets to team members to see their performance history here."
          }
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">Technical Performance History</h3>
        <p className="text-gray-600 text-sm">
          {filteredData.length} records found
          {showAchievementData && " • Live achievement data included"}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date & Team Member
              </th>
              {metrics.map((metric) => (
                <th key={metric.key} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {metric.label}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Remarks
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredData.map((entry) => (
              <tr key={entry.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {new Date(entry.date).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-500">
                      {entry.teamMemberName} ({entry.role})
                    </div>
                    {entry.hasLiveData && (
                      <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Live Data
                      </span>
                    )}
                  </div>
                </td>
                {metrics.map((metric) => (
                  <td key={metric.key} className="px-6 py-4">
                    <PerformanceBar
                      target={entry[`${metric.key}_target`] || 0}
                      achieved={entry[`${metric.key}_achieved`] || 0}
                      color={metric.color}
                      label={metric.unit}
                    />
                  </td>
                ))}
                <td className="px-6 py-4 text-sm text-gray-600 max-w-xs">
                  {entry.remarks || "No remarks"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// Main Component
export default function TMDSRFormContent() {
  const [showTargetModal, setShowTargetModal] = useState(false);
  const [currentFormData, setCurrentFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    remarks: "",
    selectedTeamMember: "",
    ...Object.fromEntries(
      tmMetrics.flatMap((m) => [
        [`${m.key}_target`, ""],
        [`${m.key}_achieved`, 0],
      ])
    ),
  });

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedTeamMember, setSelectedTeamMember] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [technicalManagerData, setTechnicalManagerData] = useState(null);
  const [achievementData, setAchievementData] = useState([]);
  const [error, setError] = useState(null);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showTMProfileModal, setShowTMProfileModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Memoized calculations
  const setMetricsCount = useMemo(() => {
    return tmMetrics.filter((metric) => {
      const target = currentFormData[`${metric.key}_target`];
      return target && target !== "";
    }).length;
  }, [currentFormData]);

  // Load data on component mount
  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      try {
        console.log("🚀 Loading initial TM data...");
        const data = await fetchTechnicalManagerData();
        setTechnicalManagerData(data);
        console.log("✅ TM data loaded successfully");
        setIsLoading(false);
      } catch (err) {
        console.error("❌ Error loading initial data:", err);
        setError("Failed to load data");
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, []);

  // Enhanced data filtering
  const filteredData = useMemo(() => {
    if (!technicalManagerData) return [];

    let filtered = [...technicalManagerData.historicalData];

    console.log("🔄 Starting data filtering:", {
      historicalRecords: technicalManagerData.historicalData.length,
      achievementRecords: achievementData.length,
      selectedTeamMember,
      startDate,
      endDate
    });

    // Apply filters
    if (selectedTeamMember) {
      filtered = filtered.filter(
        (entry) => entry.teamMemberId.toString() === selectedTeamMember.toString()
      );
    }

    if (startDate && endDate) {
      filtered = filtered.filter((entry) => {
        const entryDate = new Date(entry.date);
        const start = new Date(startDate);
        const end = new Date(endDate);

        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);
        entryDate.setHours(0, 0, 0, 0);

        return entryDate >= start && entryDate <= end;
      });
    }

    console.log("✅ Final filtered data:", filtered.length, "records");
    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [technicalManagerData, selectedTeamMember, startDate, endDate, achievementData]);

  const handleQuickSelect = (option) => {
    const { start, end } = getQuickSelectDates(option);
    setStartDate(start);
    setEndDate(end);
    setShowDatePicker(false);
  };

  // Event handlers
  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setCurrentFormData((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError(null);
      setSuccessMessage("");

      // Basic validation
      if (!currentFormData.selectedTeamMember) {
        setError("Please select a team member to assign targets!");
        return;
      }

      if (!currentFormData.date) {
        setError("Please select a date");
        return;
      }

      // Check for duplicate date
      const duplicate = technicalManagerData?.historicalData.find(
        (entry) =>
          entry.teamMemberId.toString() === currentFormData.selectedTeamMember.toString() &&
          entry.date === currentFormData.date
      );

      if (duplicate) {
        setError(
          `Target already exists for ${currentFormData.date}. Please select a different date.`
        );
        return;
      }

      // Validate that all metrics are filled
      const emptyMetrics = tmMetrics.filter((metric) => {
        const value = currentFormData[`${metric.key}_target`];
        return !value || value === "";
      });

      if (emptyMetrics.length > 0) {
        setError("All technical fields must be filled");
        return;
      }

      // Submit to API
      try {
        setIsLoading(true);
        setError(null);

        // Map form data to API payload
        const targetsData = {
          date: currentFormData.date,
          remarks: currentFormData.remarks,
          targets: Object.fromEntries(
            tmMetrics.map(metric => [
              metric.key,
              currentFormData[`${metric.key}_target`]
            ])
          ),
        };

        console.log("📤 Submitting technical targets:", {
          teamMemberId: currentFormData.selectedTeamMember,
          targetsData,
        });

        const result = await submitOrUpdateTargetsToTeam(
          currentFormData.selectedTeamMember,
          targetsData
        );

        console.log("✅ Submission successful:", result);

        // Success handling
        const updatedData = await fetchTechnicalManagerData();
        setTechnicalManagerData(updatedData);

        // Show success message
        setSuccessMessage("Technical targets assigned successfully! Notification sent to team member.");

        // Reset form after successful submission
        setTimeout(() => {
          setCurrentFormData({
            date: new Date().toISOString().split("T")[0],
            remarks: "",
            selectedTeamMember: "",
            ...Object.fromEntries(
              tmMetrics.flatMap((m) => [
                [`${m.key}_target`, ""],
                [`${m.key}_achieved`, 0],
              ])
            ),
          });
          setSuccessMessage("");
          setShowTargetModal(false);
        }, 2000);

        setIsLoading(false);
      } catch (err) {
        console.error("❌ Submission failed:", err);
        setError(err.message || "Failed to assign targets. Please try again.");
        setIsLoading(false);
      }
    },
    [currentFormData, technicalManagerData]
  );

  const handleOpenTargetForm = useCallback(() => {
    setCurrentFormData({
      date: new Date().toISOString().split("T")[0],
      remarks: "",
      selectedTeamMember: "",
      ...Object.fromEntries(
        tmMetrics.flatMap((m) => [
          [`${m.key}_target`, ""],
          [`${m.key}_achieved`, 0],
        ])
      ),
    });
    setError(null);
    setShowTargetModal(true);
  }, []);

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    if (!filteredData.length) return null;

    const totalRecords = filteredData.length;
    const uniqueMembers = new Set(filteredData.map((entry) => entry.teamMemberId)).size;

    const totalTargets = tmMetrics.reduce((sum, metric) => {
      return (
        sum +
        filteredData.reduce((entrySum, entry) => {
          const targetField = `${metric.key}_target`;
          const targetValue = entry[targetField];
          return entrySum + (Number(targetValue) || 0);
        }, 0)
      );
    }, 0);

    const totalAchieved = tmMetrics.reduce((sum, metric) => {
      return (
        sum +
        filteredData.reduce((entrySum, entry) => {
          const achievedField = `${metric.key}_achieved`;
          const achievedValue = entry[achievedField];
          return entrySum + (Number(achievedValue) || 0);
        }, 0)
      );
    }, 0);

    const overallPercentage =
      totalTargets > 0 ? (totalAchieved / totalTargets) * 100 : 0;

    return {
      totalRecords,
      uniqueMembers,
      totalTargets,
      totalAchieved,
      overallPercentage: Math.round(overallPercentage * 100) / 100,
    };
  }, [filteredData]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  if (isLoading && !technicalManagerData) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-red-500 mx-auto mb-3 sm:mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Loading technical data...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
          <div>
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              Technical Manager{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
                DSR
                <motion.span
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                />
              </span>
            </motion.h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Set technical targets and monitor ASM/CSE performance
              {technicalManagerData?.technicalManager?.name &&
                ` | Manager: ${technicalManagerData.technicalManager.name}`}
            </p>
          </div>
          <motion.button
            onClick={handleOpenTargetForm}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full lg:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 sm:px-6 rounded-lg shadow-lg transition-all text-sm sm:text-base"
          >
            Assign Technical Targets
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          <SummaryCard
            label="Profile"
            value={technicalManagerData?.technicalManager?.name?.split(" ")[0] || "TM"}
            color="red"
            icon="👤"
            subLabel="Click to view details"
            onClick={() => setShowTMProfileModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Total Team"
            value={technicalManagerData?.totalTeamMembers || 0}
            color="red"
            icon="👥"
            subLabel="ASMs & CSEs"
            onClick={() => setShowTeamModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Active Members"
            value={technicalManagerData?.activeTeamMembers || 0}
            color="red"
            icon="✅"
            subLabel="Currently active"
            onClick={() => setShowTeamModal(true)}
            clickable={true}
          />
          <SummaryCard
            label="Day Opening"
            value={technicalManagerData?.dayOpeningTime || "08:00 AM"}
            color="red"
            icon="⏰"
            subLabel="Technical operations start"
          />
          <SummaryCard
            label="Day Closing"
            value={technicalManagerData?.dayClosingTime || "05:00 PM"}
            color="red"
            icon="⏰"
            subLabel="Operations complete time"
          />
        </div>
      </motion.div>

      {/* Filters Section */}
      <motion.div
        variants={itemVariants}
        className="bg-white rounded-xl shadow-lg p-4 sm:p-6 border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800 mb-1">
              Filter Technical History
            </h2>
            <p className="text-gray-600 text-sm">
              View technical target assignments and team performance by date range
              {achievementData.length > 0 && (
                <span className="text-green-600 font-medium ml-2">
                  • {achievementData.length} achievement records loaded
                </span>
              )}
            </p>
          </div>

          {/* Summary Stats */}
          {summaryStats && (
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
                {summaryStats.totalRecords} records
              </span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                {summaryStats.uniqueMembers} members
              </span>
              <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">
                {summaryStats.overallPercentage}% achieved
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date Range
            </label>

            {/* Conditional rendering for date range display */}
            {showDatePicker ? (
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={(date) => {
                  setStartDate(date);
                  if (date && endDate) {
                    setShowDatePicker(false);
                  }
                }}
                onEndDateChange={(date) => {
                  setEndDate(date);
                  if (startDate && date) {
                    setShowDatePicker(false);
                  }
                }}
                onQuickSelect={handleQuickSelect}
                onClose={() => setShowDatePicker(false)}
              />
            ) : startDate || endDate ? (
              <div className="flex items-center gap-2">
                <div className="border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-gray-50 flex-1">
                  {startDate && endDate
                    ? `${new Date(startDate).toLocaleDateString()} - ${new Date(
                        endDate
                      ).toLocaleDateString()}`
                    : startDate
                    ? `${new Date(
                        startDate
                      ).toLocaleDateString()} - Select end date`
                    : "Select date range"}
                </div>
                <button
                  onClick={() => setShowDatePicker(true)}
                  className="text-red-600 hover:text-red-700 font-medium text-sm px-3 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Change
                </button>
                <button
                  onClick={() => {
                    setStartDate("");
                    setEndDate("");
                    setAchievementData([]);
                  }}
                  className="text-gray-600 hover:text-gray-700 font-medium text-sm px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Clear
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowDatePicker(true)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 text-left transition-colors"
              >
                Select date range...
              </button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Team Member Filter
            </label>
            <select
              value={selectedTeamMember}
              onChange={(e) => setSelectedTeamMember(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm sm:text-base"
            >
              <option value="">All Team Members</option>
              {technicalManagerData?.teamMembers.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name} - {member.role} ({member.district})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => {
              setSelectedTeamMember("");
              setStartDate("");
              setEndDate("");
              setAchievementData([]);
              setShowDatePicker(false);
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-all text-sm sm:text-base"
          >
            Clear Filters
          </button>

          {/* Active Filters Display */}
          {(selectedTeamMember || startDate || endDate) && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">Active filters:</span>
              {selectedTeamMember && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                  Member:{" "}
                  {
                    technicalManagerData?.teamMembers.find(
                      (member) => member.id.toString() === selectedTeamMember.toString()
                    )?.name
                  }
                </span>
              )}
              {startDate && endDate && (
                <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                  {startDate} to {endDate}
                </span>
              )}
              {achievementData.length > 0 && (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                  {achievementData.length} achievement records
                </span>
              )}
            </div>
          )}
        </div>

        {/* Success/Error Messages */}
        {successMessage && (
          <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            {successMessage}
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}
      </motion.div>

      {/* Technical Performance History Table */}
      <PerformanceHistoryTable
        filteredData={filteredData}
        metrics={tmMetrics}
        itemVariants={itemVariants}
        showAchievementData={achievementData.length > 0}
      />

      {/* Modals */}
      <AnimatePresence>
        {showTargetModal && (
          <TMTargetModal
            show={showTargetModal}
            onClose={() => {
              setShowTargetModal(false);
              setError(null);
              setSuccessMessage("");
            }}
            formData={currentFormData}
            isLoading={isLoading}
            teamMembers={technicalManagerData?.teamMembers || []}
            metrics={tmMetrics}
            setMetricsCount={setMetricsCount}
            onChange={handleChange}
            onSubmit={handleSubmit}
            error={error}
            historicalData={technicalManagerData?.historicalData || []}
            successMessage={successMessage}
          />
        )}

        {showTMProfileModal && (
          <Modal
            onClose={() => setShowTMProfileModal(false)}
            title="Technical Manager Profile"
          >
            {technicalManagerData?.technicalManager ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold">
                    {technicalManagerData.technicalManager.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                      {technicalManagerData.technicalManager.name}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {technicalManagerData.technicalManager.region}
                    </p>
                    <p className="text-red-600 text-sm font-medium">
                      {technicalManagerData.technicalManager.specialization}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {technicalManagerData.technicalManager.email}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 ml-5">
                      Phone:
                    </span>
                    <p className="text-gray-600 text-sm sm:text-base ml-5">
                      {technicalManagerData.technicalManager.phone}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Region:</span>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {technicalManagerData.technicalManager.region}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700 ml-5">
                      Employee ID:
                    </span>
                    <p className="text-gray-600 text-sm sm:text-base ml-5">
                      {technicalManagerData.technicalManager.employeeId}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No profile data available</p>
            )}
          </Modal>
        )}

        {showTeamModal && (
          <Modal
            onClose={() => setShowTeamModal(false)}
            title="Technical Team Members"
          >
            {technicalManagerData?.teamMembers &&
            technicalManagerData.teamMembers.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <p className="text-gray-600 text-sm sm:text-base">
                    Total Members: {technicalManagerData.teamMembers.length} | Active:{" "}
                    {technicalManagerData.activeTeamMembers}
                  </p>
                  <div className="flex gap-2 text-xs">
                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded">
                      ASM: {technicalManagerData.teamMembers.filter(m => m.role === 'ASM').length}
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                      CSE: {technicalManagerData.teamMembers.filter(m => m.role === 'CSE').length}
                    </span>
                  </div>
                </div>
                <div className="grid gap-3 max-h-80 sm:max-h-96 overflow-y-auto">
                  {technicalManagerData.teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-3 sm:p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2 sm:space-x-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                              {member.name}
                            </h4>
                            <p className="text-gray-600 text-xs sm:text-sm">
                              {member.role} • {member.district}, {member.state}
                            </p>
                            <p className="text-red-600 text-xs font-medium">
                              {member.specialization}
                            </p>
                            {member.email && (
                              <p className="text-gray-500 text-xs">
                                {member.email}
                              </p>
                            )}
                          </div>
                        </div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            member.status === "active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {member.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-gray-600">No team members found</p>
            )}
          </Modal>
        )}
      </AnimatePresence>
    </motion.div>
  );
}