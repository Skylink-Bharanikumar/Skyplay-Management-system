import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useMemo, memo } from "react";

// TM-specific activities
const tmActivities = [
  {
    key: "check_start_of_day",
    label: "Check Start-of-Day Checklist",
    description: "Complete daily startup procedures and system checks",
    color: "red",
  },
  {
    key: "monitor_network",
    label: "Monitor Network & Review Tickets",
    description: "Monitor network performance and review support tickets",
    color: "green",
  },
  {
    key: "log_issues",
    label: "Log Issues & Notify ASM/Partners",
    description: "Document issues and notify relevant stakeholders",
    color: "orange",
  },
  {
    key: "update_documentation",
    label: "Update Documentation & Mark Task Complete",
    description: "Maintain documentation and close completed tasks",
    color: "purple",
  },
  {
    key: "technical_support",
    label: "Technical Support Resolution",
    description: "Resolve technical support requests",
    color: "red",
  },
  {
    key: "system_maintenance",
    label: "System Maintenance Tasks",
    description: "Complete scheduled system maintenance",
    color: "indigo",
  },
  {
    key: "compliance_checks",
    label: "Compliance & Security Checks",
    description: "Perform compliance and security verifications",
    color: "yellow",
  },
];

// Mock data for TM
const mockTMData = {
  technicalManager: {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@company.com",
    phone: "+91-9876543210",
    region: "South Zone",
    employeeId: "TM00234",
    specialization: "Network Infrastructure",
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
      email: "arun.sharma@company.com",
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "CSE",
      district: "Bangalore Rural",
      state: "Karnataka",
      specialization: "Customer Support",
      status: "active",
      email: "priya.patel@company.com",
    },
    {
      id: 3,
      name: "Suresh Reddy",
      role: "ASM",
      district: "Chennai",
      state: "Tamil Nadu",
      specialization: "Technical Deployment",
      status: "active",
      email: "suresh.reddy@company.com",
    },
  ],
  historicalData: [
    {
      id: 1,
      date: "2024-01-15",
      teamMemberId: 1,
      teamMemberName: "Arun Sharma",
      role: "ASM",
      activities: [
        "check_start_of_day",
        "monitor_network",
        "log_issues",
        "system_maintenance",
      ],
      remarks: "Assigned network monitoring and maintenance tasks",
      status: "completed",
      created_at: "2024-01-15T08:00:00Z",
      updated_at: "2024-01-15T17:30:00Z",
    },
    {
      id: 2,
      date: "2024-01-15",
      teamMemberId: 2,
      teamMemberName: "Priya Patel",
      role: "CSE",
      activities: [
        "check_start_of_day",
        "technical_support",
        "update_documentation",
      ],
      remarks: "Assigned customer support and documentation tasks",
      status: "in_progress",
      created_at: "2024-01-15T08:15:00Z",
      updated_at: "2024-01-15T16:45:00Z",
    },
  ],
};

// Mock API functions
const fetchTechnicalManagerData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return mockTMData;
};

const submitActivitiesToTeam = async (teamMemberId, activitiesData) => {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return { success: true, message: "Activities assigned successfully" };
};

const updateActivityStatus = async (activityId, status) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true, message: "Activity status updated successfully" };
};

const deleteActivity = async (activityId) => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true, message: "Activity deleted successfully" };
};

function TMActivityManagement() {
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [editingActivity, setEditingActivity] = useState(null);
  const [assignedActivities, setAssignedActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingActivities, setFetchingActivities] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });
  const [technicalManagerData, setTechnicalManagerData] = useState(null);

  useEffect(() => {
    fetchTechnicalManagerActivities();
  }, []);

  const fetchTechnicalManagerActivities = async () => {
    try {
      setFetchingActivities(true);
      const data = await fetchTechnicalManagerData();
      setTechnicalManagerData(data);

      let activities = [];
      if (data && data.historicalData && Array.isArray(data.historicalData)) {
        activities = data.historicalData;
      }

      activities.sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );

      setAssignedActivities(activities);
      setDateRange({ startDate: null, endDate: null });
    } catch (error) {
      console.error("❌ Error fetching activities:", error);
      showToast("Failed to load activities", "error");
      setAssignedActivities([]);
    } finally {
      setFetchingActivities(false);
    }
  };

  const filterActivitiesByDate = useCallback(
    (activities, startDate, endDate) => {
      if (!startDate || !endDate) {
        return activities;
      }

      const filterStart = new Date(startDate);
      filterStart.setHours(0, 0, 0, 0);

      const filterEnd = new Date(endDate);
      filterEnd.setHours(23, 59, 59, 999);

      const filtered = activities.filter((activity) => {
        if (!activity.date) return false;

        const activityDate = new Date(activity.date);
        activityDate.setHours(0, 0, 0, 0);

        return activityDate >= filterStart && activityDate <= filterEnd;
      });

      return filtered;
    },
    []
  );

  useEffect(() => {
    if (dateRange.startDate && dateRange.endDate) {
      const filtered = filterActivitiesByDate(
        assignedActivities,
        dateRange.startDate,
        dateRange.endDate
      );
      setFilteredActivities(filtered);
    } else {
      setFilteredActivities(assignedActivities);
    }
  }, [dateRange, assignedActivities, filterActivitiesByDate]);

  const showToast = useCallback((message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  }, []);

  const handleAssignSuccess = useCallback(() => {
    setShowAssignForm(false);
    setEditingActivity(null);
    fetchTechnicalManagerActivities();
    showToast("Activities assigned successfully!", "success");
  }, []);

  const handleEditActivity = useCallback((activity) => {
    setEditingActivity(activity);
    setShowAssignForm(true);
  }, []);

  const handleUpdateActivityStatus = async (activityId, status) => {
    try {
      setLoading(true);
      await updateActivityStatus(activityId, status);
      showToast("Activity status updated successfully!", "success");
      fetchTechnicalManagerActivities();
    } catch (error) {
      console.error("❌ Error updating activity status:", error);
      showToast("Failed to update activity status", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteActivity = async (activityId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this activity assignment? This action cannot be undone."
      )
    ) {
      return;
    }

    try {
      setLoading(true);
      await deleteActivity(activityId);
      showToast("Activity assignment deleted successfully!", "success");
      fetchTechnicalManagerActivities();
    } catch (error) {
      console.error("❌ Error deleting activity:", error);
      showToast("Failed to delete activity assignment", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeSelect = useCallback((startDate, endDate) => {
    setDateRange({ startDate, endDate });
    showToast("Date filter applied", "success");
  }, []);

  const clearDateFilter = useCallback(() => {
    setDateRange({ startDate: null, endDate: null });
    showToast("Date filter cleared", "success");
  }, []);

  const getStatusColor = useCallback((status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200";
      case "in_progress":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  }, []);

  const formatDate = useCallback((dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }, []);

  const formatDateTime = useCallback((dateTimeString) => {
    if (!dateTimeString) return "N/A";
    return new Date(dateTimeString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  const displayActivities = useMemo(
    () => filteredActivities,
    [filteredActivities]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100 p-4 sm:p-8"
    >
      <div className="max-w-10xl mx-auto">
        {/* Header with Enhanced Design */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 text-left"
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Technical Manager{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 relative  pb-3 inline-block">
              Activity Management
              <motion.span
                className="absolute -bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-2">
            Manage and track technical activities assigned to ASMs and CSEs
          </p>
        </motion.div>

        {/* Enhanced Filters Section with Neomorphic Design */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-6"
        >
          <div className="bg-white rounded-3xl p-6 shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Date Range Section */}
              <div className="lg:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-gray-900 font-bold text-lg">
                    Date Range Filter
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Start Date
                    </label>
                    <div className="relative group">
                      <input
                        type="date"
                        value={dateRange.startDate || ""}
                        onChange={(e) =>
                          setDateRange({ ...dateRange, startDate: e.target.value })
                        }
                        style={{
                          colorScheme: 'light'
                        }}
                        className="w-full bg-white border-0 rounded-2xl px-5 py-4 shadow-[inset_3px_3px_6px_rgba(209,213,230,0.6),inset_-3px_-3px_6px_rgba(255,255,255,0.9)] focus:outline-none focus:shadow-[inset_5px_5px_10px_rgba(209,213,230,0.8),inset_-5px_-5px_10px_rgba(255,255,255,1)] text-gray-700 font-semibold transition-all duration-300 hover:shadow-[inset_4px_4px_8px_rgba(209,213,230,0.7),inset_-4px_-4px_8px_rgba(255,255,255,0.95)]"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-lg p-1.5 shadow-sm">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      End Date
                    </label>
                    <div className="relative group">
                      <input
                        type="date"
                        value={dateRange.endDate || ""}
                        onChange={(e) =>
                          setDateRange({ ...dateRange, endDate: e.target.value })
                        }
                        style={{
                          colorScheme: 'light'
                        }}
                        className="w-full bg-white border-0 rounded-2xl px-5 py-4 shadow-[inset_3px_3px_6px_rgba(209,213,230,0.6),inset_-3px_-3px_6px_rgba(255,255,255,0.9)] focus:outline-none focus:shadow-[inset_5px_5px_10px_rgba(209,213,230,0.8),inset_-5px_-5px_10px_rgba(255,255,255,1)] text-gray-700 font-semibold transition-all duration-300 hover:shadow-[inset_4px_4px_8px_rgba(209,213,230,0.7),inset_-4px_-4px_8px_rgba(255,255,255,0.95)]"
                      />
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-lg p-1.5 shadow-sm">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setEditingActivity(null);
                    setShowAssignForm(true);
                  }}
                  className="w-full bg-gradient-to-r from-red-500 via-red-600 to-rose-600 hover:from-red-600 hover:via-red-700 hover:to-rose-700 text-white px-6 py-3.5 rounded-2xl font-semibold shadow-[4px_4px_12px_rgba(239,68,68,0.3)] hover:shadow-[6px_6px_16px_rgba(239,68,68,0.4)] transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Assign Activities
                </motion.button>
                {dateRange.startDate && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={clearDateFilter}
                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-2xl font-semibold shadow-[4px_4px_12px_#d1d9e6,-4px_-4px_12px_#ffffff] hover:shadow-[6px_6px_16px_#d1d9e6,-6px_-6px_16px_#ffffff] transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                    Clear Filter
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Date Range Display */}
        {dateRange.startDate && dateRange.endDate && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <div className="bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 rounded-2xl p-4 shadow-[4px_4px_12px_rgba(239,68,68,0.1)]">
              <div className="flex items-center gap-3">
                <div className="bg-red-100 rounded-full p-2">
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                </div>
                <p className="text-red-800 font-semibold text-sm flex-1">
                  Showing activities from{" "}
                  <span className="font-bold">
                    {formatDate(dateRange.startDate)}
                  </span>{" "}
                  to{" "}
                  <span className="font-bold">{formatDate(dateRange.endDate)}</span>
                  <span className="text-red-600 ml-2">
                    ({filteredActivities.length} of {assignedActivities.length}{" "}
                    assignments)
                  </span>
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Activity History with Enhanced Card Design */}
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-1">
                Technical Activity History
              </h3>
              <p className="text-gray-600 text-sm font-medium">
                Track and manage all assigned technical activities
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 bg-gradient-to-r from-gray-100 to-gray-50 px-4 py-2 rounded-full font-semibold shadow-[inset_2px_2px_4px_#d1d9e6,inset_-2px_-2px_4px_#ffffff]">
                {displayActivities.length} assignments
              </span>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchTechnicalManagerActivities}
                disabled={fetchingActivities}
                className="text-gray-600 hover:text-red-600 p-2.5 rounded-xl bg-gray-50 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] hover:shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff] transition-all duration-200 disabled:opacity-50"
                title="Refresh"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </motion.button>
            </div>
          </div>

          {fetchingActivities ? (
            <div className="text-center py-16">
              <div className="w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 font-semibold">
                Loading technical activities...
              </p>
            </div>
          ) : displayActivities.length > 0 ? (
            <div className="space-y-4">
              {displayActivities.map((activity, index) => (
                <TMActivityCard
                  key={activity.id}
                  activity={activity}
                  index={index}
                  loading={loading}
                  onEdit={handleEditActivity}
                  onStatusUpdate={handleUpdateActivityStatus}
                  onDelete={handleDeleteActivity}
                  getStatusColor={getStatusColor}
                  formatDate={formatDate}
                  formatDateTime={formatDateTime}
                />
              ))}
            </div>
          ) : (
            <TMActivityEmptyState
              hasDateFilter={!!dateRange.startDate}
              onAssignActivity={() => setShowAssignForm(true)}
            />
          )}
        </motion.div>

        {/* Assign/Edit Activity Form Popup */}
        <AnimatePresence>
          {(showAssignForm || editingActivity) && (
            <TMAssignActivityFormPopup
              activity={editingActivity}
              onClose={() => {
                setShowAssignForm(false);
                setEditingActivity(null);
              }}
              onSuccess={handleAssignSuccess}
              technicalManagerData={technicalManagerData}
            />
          )}
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toast.show && (
            <TMActivityToastNotification
              message={toast.message}
              type={toast.type}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Enhanced TM Activity Card Component
const TMActivityCard = memo(
  ({
    activity,
    index,
    loading,
    onEdit,
    onStatusUpdate,
    onDelete,
    getStatusColor,
    formatDate,
    formatDateTime,
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff] hover:shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff] transition-all duration-300"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border border-red-200 rounded-full px-4 py-1.5 text-xs font-bold shadow-sm">
              {activity.role}
            </span>
            <span
              className={`rounded-full px-4 py-1.5 text-xs font-bold border shadow-sm ${getStatusColor(
                activity.status
              )}`}
            >
              {activity.status ? activity.status.replace("_", " ").toUpperCase() : "PENDING"}
            </span>
            <span className="text-xs text-gray-500 bg-gradient-to-r from-gray-100 to-gray-50 px-3 py-1.5 rounded-full font-semibold shadow-sm">
              ID: {activity.id}
            </span>
          </div>

          <h4 className="text-xl font-bold text-gray-900 mb-4 break-words">
            {activity.teamMemberName}
          </h4>

          <div className="mb-4">
            <h5 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <svg
                className="w-4 h-4 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                />
              </svg>
              Assigned Activities:
            </h5>
            <div className="flex flex-wrap gap-2">
              {activity.activities.map((activityKey) => {
                const activityObj = tmActivities.find(
                  (a) => a.key === activityKey
                );
                return (
                  <span
                    key={activityKey}
                    className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-semibold border shadow-sm bg-${activityObj?.color}-50 text-${activityObj?.color}-800 border-${activityObj?.color}-200`}
                  >
                    {activityObj?.label || activityKey}
                  </span>
                );
              })}
            </div>
          </div>

          <TMActivityMetadata activity={activity} formatDate={formatDate} />

          {activity.remarks && (
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 shadow-sm">
              <p className="text-sm text-gray-700 font-medium">
                <strong className="text-gray-900 flex items-center gap-2 mb-1">
                  <svg
                    className="w-4 h-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                    />
                  </svg>
                  Remarks:
                </strong>
                {activity.remarks}
              </p>
            </div>
          )}

          <div className="mt-4 text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2 inline-block">
            <div className="flex items-center gap-2">
              <svg
                className="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Created: {formatDateTime(activity.created_at)}
              {activity.updated_at !== activity.created_at && (
                <span className="ml-2">
                  • Updated: {formatDateTime(activity.updated_at)}
                </span>
              )}
            </div>
          </div>
        </div>

        <TMActivityActions
          activity={activity}
          loading={loading}
          onEdit={onEdit}
          onStatusUpdate={onStatusUpdate}
          onDelete={onDelete}
          getStatusColor={getStatusColor}
        />
      </div>
    </motion.div>
  )
);

// Enhanced TM Metadata Component
const TMActivityMetadata = memo(({ activity, formatDate }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600">
    <div className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-gray-100 p-3 rounded-xl shadow-sm">
      <div className="bg-white p-2 rounded-lg shadow-sm">
        <svg
          className="w-5 h-5 text-red-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-bold text-gray-900 truncate text-sm">
          {activity.teamMemberName}
        </div>
        <div className="text-xs text-gray-500 font-medium">{activity.role}</div>
      </div>
    </div>
    <div className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-gray-100 p-3 rounded-xl shadow-sm">
      <div className="bg-white p-2 rounded-lg shadow-sm">
        <svg
          className="w-5 h-5 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
      <div className="flex-1">
        <div className="font-bold text-gray-900 text-sm">
          {formatDate(activity.date)}
        </div>
        <div className="text-xs text-gray-500 font-medium">Activity Date</div>
      </div>
    </div>
    <div className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-gray-100 p-3 rounded-xl shadow-sm">
      <div className="bg-white p-2 rounded-lg shadow-sm">
        <svg
          className="w-5 h-5 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </div>
      <div className="flex-1">
        <div className="font-bold text-gray-900 text-sm">
          {activity.activities.length}
        </div>
        <div className="text-xs text-gray-500 font-medium">Activities</div>
      </div>
    </div>
  </div>
));

// Enhanced TM Actions Component
const TMActivityActions = memo(
  ({ activity, loading, onEdit, onStatusUpdate, onDelete, getStatusColor }) => (
    <div className="flex flex-col gap-3 min-w-[160px]">
      <div className="relative">
        <select
          value={activity.status || "pending"}
          onChange={(e) => onStatusUpdate(activity.id, e.target.value)}
          disabled={loading}
          className={`w-full border-0 rounded-xl px-4 py-3 text-sm font-bold focus:outline-none appearance-none cursor-pointer transition-all duration-200 shadow-[inset_3px_3px_6px_#d1d9e6,inset_-3px_-3px_6px_#ffffff] hover:shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] disabled:opacity-50 disabled:cursor-not-allowed ${getStatusColor(
            activity.status
          )}`}
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>

      <div className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onEdit(activity)}
          disabled={loading}
          className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 shadow-[4px_4px_8px_rgba(59,130,246,0.3)] hover:shadow-[6px_6px_12px_rgba(59,130,246,0.4)]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          Edit
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onDelete(activity.id)}
          disabled={loading}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 shadow-[4px_4px_8px_rgba(239,68,68,0.3)] hover:shadow-[6px_6px_12px_rgba(239,68,68,0.4)]"
          title="Delete Activity"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </motion.button>
      </div>
    </div>
  )
);

// Enhanced TM Empty State Component
const TMActivityEmptyState = memo(({ hasDateFilter, onAssignActivity }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="text-center py-16 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border-2 border-dashed border-gray-300 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff]"
  >
    <div className="text-6xl mb-4">🔧</div>
    <h3 className="text-2xl font-bold text-gray-900 mb-3">
      {hasDateFilter
        ? "No Technical Activities Found"
        : "No Technical Activities Yet"}
    </h3>
    <p className="text-gray-600 text-base mb-8 max-w-md mx-auto font-medium">
      {hasDateFilter
        ? "No technical activities found in the selected date range. Try adjusting your filters."
        : "Get started by assigning your first technical activities to team members"}
    </p>
    {!hasDateFilter && (
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAssignActivity}
        className="bg-gradient-to-r from-red-500 via-red-600 to-rose-600 hover:from-red-600 hover:via-red-700 hover:to-rose-700 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-200 shadow-[6px_6px_16px_rgba(239,68,68,0.3)] hover:shadow-[8px_8px_20px_rgba(239,68,68,0.4)] inline-flex items-center gap-2"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 4v16m8-8H4"
          />
        </svg>
        Assign First Activities
      </motion.button>
    )}
  </motion.div>
));

// Enhanced TM Toast Notification Component
const TMActivityToastNotification = memo(({ message, type }) => (
  <motion.div
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 50, scale: 0.9 }}
    className="fixed bottom-6 right-6 left-6 sm:left-auto sm:right-6 z-50 max-w-md mx-auto sm:mx-0"
  >
    <div
      className={`rounded-2xl shadow-[8px_8px_20px_rgba(0,0,0,0.2)] px-6 py-4 ${
        type === "success"
          ? "bg-gradient-to-r from-green-500 to-emerald-600"
          : "bg-gradient-to-r from-red-500 to-rose-600"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="bg-white/20 rounded-full p-2">
          {type === "success" ? (
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
        </div>
        <span className="font-bold text-white text-sm flex-1">{message}</span>
      </div>
    </div>
  </motion.div>
));

// Enhanced TM Assign Activity Form Popup
function TMAssignActivityFormPopup({
  activity,
  onClose,
  onSuccess,
  technicalManagerData,
}) {
  const isEditing = !!activity;

  const [assignForm, setAssignForm] = useState({
    selectedTeamMember: activity?.teamMemberId?.toString() || "",
    date: activity?.date || new Date().toISOString().split("T")[0],
    remarks: activity?.remarks || "",
    selectedActivities: activity?.activities || [],
  });

  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedActivitiesCount, setSelectedActivitiesCount] = useState(
    assignForm.selectedActivities.length
  );
  const [showCustomActivity, setShowCustomActivity] = useState(false);
  const [customActivity, setCustomActivity] = useState("");

  const teamMembers = technicalManagerData?.teamMembers || [];

  useEffect(() => {
    setSelectedActivitiesCount(assignForm.selectedActivities.length);
  }, [assignForm.selectedActivities]);

  const validateForm = () => {
    const errors = {};
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (!assignForm.selectedTeamMember)
      errors.selectedTeamMember = "Please select a team member";
    if (!assignForm.date) errors.date = "Activity date is required";
    if (assignForm.selectedActivities.length === 0)
      errors.selectedActivities = "Please select at least one activity";

    if (assignForm.date) {
      const selectedDate = new Date(assignForm.date);
      if (selectedDate < currentDate)
        errors.date = "Activity date cannot be in the past";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAssignForm((prev) => ({ ...prev, [name]: value }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleActivityToggle = (activityKey) => {
    setAssignForm((prev) => {
      const isSelected = prev.selectedActivities.includes(activityKey);
      if (isSelected) {
        return {
          ...prev,
          selectedActivities: prev.selectedActivities.filter(
            (key) => key !== activityKey
          ),
        };
      } else {
        return {
          ...prev,
          selectedActivities: [...prev.selectedActivities, activityKey],
        };
      }
    });
  };

  const handleCustomActivitySubmit = () => {
    if (!customActivity.trim()) return;

    const newActivity = {
      key: `custom_${Date.now()}`,
      label: customActivity.trim(),
      description: "Custom technical activity",
      color: "blue",
    };

    tmActivities.push(newActivity);
    handleActivityToggle(newActivity.key);
    setCustomActivity("");
    setShowCustomActivity(false);
  };

  const submitAssignment = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const activitiesData = {
        teamMemberId: parseInt(assignForm.selectedTeamMember),
        date: assignForm.date,
        remarks: assignForm.remarks.trim(),
        activities: assignForm.selectedActivities,
      };

      if (isEditing) {
        await submitActivitiesToTeam(activity.id, activitiesData);
      } else {
        await submitActivitiesToTeam(
          assignForm.selectedTeamMember,
          activitiesData
        );
      }

      onSuccess();
    } catch (error) {
      console.error("❌ Error saving activities:", error);
      alert(`Error: ${error.message || "Failed to save activities"}`);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] w-full max-w-4xl max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-red-500 via-red-600 to-rose-600 p-6 sm:p-8">
          <div className="flex justify-between items-start">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-white truncate">
                {isEditing
                  ? "Edit Technical Activities"
                  : "Assign Technical Activities"}
              </h2>
              <p className="text-red-100 text-base font-semibold">
                {isEditing
                  ? "Update technical activity assignment"
                  : "Assign technical activities to team members"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-2 rounded-xl hover:bg-white/20 flex-shrink-0 ml-4"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto max-h-[calc(90vh-240px)]">
          {/* Team Member Selection */}
          <div>
            <label className="block text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-red-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              Select Team Member *
            </label>
            <div className="relative">
              <select
                name="selectedTeamMember"
                value={assignForm.selectedTeamMember}
                onChange={handleInputChange}
                className={`w-full border-0 rounded-2xl px-5 py-4 focus:outline-none text-gray-700 font-semibold appearance-none bg-gray-50 cursor-pointer transition-all duration-200 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] hover:shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff] ${
                  formErrors.selectedTeamMember
                    ? "ring-2 ring-red-500"
                    : ""
                }`}
              >
                <option value="" className="text-gray-500">
                  Choose ASM or CSE...
                </option>
                {teamMembers.map((member) => (
                  <option
                    key={member.id}
                    value={member.id}
                    className="text-gray-700 bg-white"
                  >
                    {member.name} - {member.role} ({member.district})
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg
                  className={`w-5 h-5 ${
                    formErrors.selectedTeamMember
                      ? "text-red-500"
                      : "text-gray-400"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
            {formErrors.selectedTeamMember && (
              <p className="mt-2 text-red-600 text-sm font-bold flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {formErrors.selectedTeamMember}
              </p>
            )}
          </div>

          {/* Date Selection */}
          <div>
            <label className="block text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Activity Date *
            </label>
            <div className="relative">
              <input
                type="date"
                name="date"
                value={assignForm.date}
                onChange={handleInputChange}
                min={getCurrentDate()}
                className={`w-full border-0 rounded-2xl px-5 py-4 focus:outline-none text-gray-700 font-semibold bg-gray-50 transition-all duration-200 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] hover:shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff] ${
                  formErrors.date ? "ring-2 ring-red-500" : ""
                }`}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-blue-600 pointer-events-none">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
            {formErrors.date && (
              <p className="mt-2 text-red-600 text-sm font-bold flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {formErrors.date}
              </p>
            )}
          </div>

          {/* Activities Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                Select Technical Activities *
              </h3>
              <span className="text-sm text-white bg-gradient-to-r from-red-500 to-rose-600 px-4 py-1.5 rounded-full font-bold shadow-md">
                {selectedActivitiesCount} / {tmActivities.length}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {tmActivities.map((activity) => {
                const isSelected = assignForm.selectedActivities.includes(
                  activity.key
                );
                return (
                  <motion.div
                    key={activity.key}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`rounded-2xl p-4 cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? `bg-gradient-to-br from-${activity.color}-50 to-${activity.color}-100 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.1),4px_4px_12px_rgba(0,0,0,0.1)] border-2 border-${activity.color}-300`
                        : "bg-gray-50 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] hover:shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff] border-2 border-transparent"
                    }`}
                    onClick={() => handleActivityToggle(activity.key)}
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mt-0.5 flex-shrink-0 transition-all duration-200 ${
                          isSelected
                            ? `bg-${activity.color}-500 border-${activity.color}-600 text-white shadow-md`
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        {isSelected && (
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={3}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4
                          className={`font-bold text-sm mb-1 ${
                            isSelected
                              ? `text-${activity.color}-900`
                              : "text-gray-900"
                          }`}
                        >
                          {activity.label}
                        </h4>
                        <p className="text-xs text-gray-600 font-medium leading-relaxed">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {formErrors.selectedActivities && (
              <p className="mt-3 text-red-600 text-sm font-bold flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {formErrors.selectedActivities}
              </p>
            )}

            {/* Add Custom Activity Button */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="border-2 border-dashed border-gray-300 rounded-2xl p-4 cursor-pointer hover:border-red-400 hover:bg-red-50 transition-all duration-200 mt-4 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05)]"
              onClick={() => setShowCustomActivity(true)}
            >
              <div className="flex items-center justify-center space-x-2 text-gray-600 hover:text-red-600">
                <div className="bg-white rounded-full p-1.5 shadow-sm">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <span className="font-bold">Add Custom Activity</span>
              </div>
            </motion.div>

            {/* Custom Activity Input Modal */}
            <AnimatePresence>
              {showCustomActivity && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/60 backdrop-blur-md z-[60] flex items-center justify-center p-4"
                  onClick={() => setShowCustomActivity(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] w-full max-w-md p-6 sm:p-8"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-2">
                        <svg
                          className="w-6 h-6 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          />
                        </svg>
                      </div>
                      Add Custom Activity
                    </h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">
                          Activity Description
                        </label>
                        <textarea
                          value={customActivity}
                          onChange={(e) => setCustomActivity(e.target.value)}
                          placeholder="Enter custom technical activity..."
                          className="w-full border-0 rounded-2xl px-4 py-3 focus:outline-none text-gray-900 placeholder-gray-400 resize-none bg-gray-50 font-medium shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] focus:shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff] transition-all duration-200"
                          rows="4"
                        />
                      </div>

                      <div className="flex justify-end gap-3 pt-4">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setShowCustomActivity(false)}
                          className="px-6 py-3 text-gray-600 hover:text-gray-800 font-bold rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                        >
                          Cancel
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleCustomActivitySubmit}
                          disabled={!customActivity.trim()}
                          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white rounded-xl font-bold flex items-center gap-2 shadow-[4px_4px_12px_rgba(59,130,246,0.3)]"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 4v16m8-8H4"
                            />
                          </svg>
                          Add Activity
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Remarks */}
          <div>
            <label className="block text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-purple-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                />
              </svg>
              Instructions & Remarks
            </label>
            <textarea
              name="remarks"
              value={assignForm.remarks}
              onChange={handleInputChange}
              className="w-full border-0 rounded-2xl px-5 py-4 focus:outline-none text-gray-900 placeholder-gray-400 resize-none font-medium bg-gray-50 shadow-[inset_4px_4px_8px_#d1d9e6,inset_-4px_-4px_8px_#ffffff] focus:shadow-[inset_6px_6px_12px_#d1d9e6,inset_-6px_-6px_12px_#ffffff] transition-all duration-200"
              rows="4"
              placeholder="Add specific instructions, priorities, or notes for the team member..."
            />
          </div>

          {/* Selected Activities Preview */}
          {selectedActivitiesCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-5 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.05)]"
            >
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="bg-green-500 rounded-full p-1.5">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                Selected Activities ({selectedActivitiesCount}):
              </h4>
              <div className="flex flex-wrap gap-2">
                {assignForm.selectedActivities.map((activityKey) => {
                  const activity = tmActivities.find(
                    (a) => a.key === activityKey
                  );
                  return (
                    <span
                      key={activityKey}
                      className={`inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold bg-white shadow-sm border-2 text-${activity.color}-700 border-${activity.color}-200`}
                    >
                      {activity.label}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>

        <div className="border-t-2 border-gray-100 p-6 sm:p-8 bg-gradient-to-b from-gray-50 to-white">
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="px-8 py-3.5 border-0 text-gray-700 rounded-2xl hover:bg-gray-200 transition-all duration-200 font-bold order-2 sm:order-1 bg-gray-100 shadow-[4px_4px_8px_#d1d9e6,-4px_-4px_8px_#ffffff] hover:shadow-[6px_6px_12px_#d1d9e6,-6px_-6px_12px_#ffffff]"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={submitAssignment}
              disabled={loading || selectedActivitiesCount === 0}
              className="px-8 py-3.5 bg-gradient-to-r from-red-500 via-red-600 to-rose-600 hover:from-red-600 hover:via-red-700 hover:to-rose-700 disabled:from-gray-300 disabled:to-gray-400 text-white rounded-2xl transition-all duration-200 font-bold flex items-center gap-2 justify-center order-1 sm:order-2 shadow-[6px_6px_16px_rgba(239,68,68,0.3)] hover:shadow-[8px_8px_20px_rgba(239,68,68,0.4)]"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="text-base">
                    {isEditing ? "Updating..." : "Assigning..."}
                  </span>
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-base">
                    {isEditing ? "Update Activities" : "Assign Activities"}
                  </span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default TMActivityManagement;