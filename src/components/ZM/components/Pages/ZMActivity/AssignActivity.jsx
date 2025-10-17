import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback, useMemo, memo } from "react";
import activityApi from "../../../services/activityApi";
import DateRangePicker from "./DateRangePicker";

function AssignActivity() {
  const [showAssignForm, setShowAssignForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [assignedActivities, setAssignedActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingActivities, setFetchingActivities] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [showDateFilter, setShowDateFilter] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });

  useEffect(() => {
    fetchAssignedActivities();
  }, []);

  // Fixed date filtering - Filter by task start_date and end_date
  const filterActivitiesByDate = useCallback((activities, startDate, endDate) => {
    if (!startDate || !endDate) {
      return activities;
    }

    // Create normalized dates at start and end of day
    const filterStart = new Date(startDate);
    filterStart.setHours(0, 0, 0, 0);
    
    const filterEnd = new Date(endDate);
    filterEnd.setHours(23, 59, 59, 999);

    const filtered = activities.filter((activity) => {
      if (!activity.start_date || !activity.end_date) return false;
      
      // Get task's start and end dates
      const taskStart = new Date(activity.start_date);
      taskStart.setHours(0, 0, 0, 0);
      
      const taskEnd = new Date(activity.end_date);
      taskEnd.setHours(23, 59, 59, 999);
      
      // Check if task date range overlaps with filter date range
      // Task overlaps if: task starts before filter ends AND task ends after filter starts
      return taskStart <= filterEnd && taskEnd >= filterStart;
    });

    return filtered;
  }, []);

  // Update filtered activities when date range or assigned activities change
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

  const fetchAssignedActivities = async () => {
    try {
      setFetchingActivities(true);
      const response = await activityApi.getActivityHistory();

      let activities = [];
      if (response && response.status === "success" && Array.isArray(response.data)) {
        activities = response.data;
      } else if (Array.isArray(response)) {
        activities = response;
      }

      activities.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      
      setAssignedActivities(activities);
      // Reset date filter when fetching new data
      setDateRange({ startDate: null, endDate: null });
    } catch (error) {
      console.error("❌ Error fetching activities:", error);
      showToast("Failed to load activities", "error");
      setAssignedActivities([]);
    } finally {
      setFetchingActivities(false);
    }
  };

  const showToast = useCallback((message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  }, []);

  const handleAssignSuccess = useCallback(() => {
    setShowAssignForm(false);
    setEditingTask(null);
    fetchAssignedActivities();
    showToast("Task assigned successfully!", "success");
  }, []);

  const handleEditTask = useCallback((task) => {
    setEditingTask(task);
    setShowAssignForm(true);
  }, []);

  const handleUpdateTaskStatus = async (taskId, status) => {
    try {
      setLoading(true);
      await activityApi.updateTaskStatus(taskId, status);
      showToast("Task status updated successfully!", "success");
      fetchAssignedActivities();
    } catch (error) {
      console.error("❌ Error updating task status:", error);
      showToast("Failed to update task status", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task? This action cannot be undone.")) {
      return;
    }

    try {
      setLoading(true);
      await activityApi.deleteTask(taskId);
      showToast("Task deleted successfully!", "success");
      fetchAssignedActivities();
    } catch (error) {
      console.error("❌ Error deleting task:", error);
      showToast("Failed to delete task", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDateRangeSelect = useCallback((startDate, endDate) => {
    setDateRange({ startDate, endDate });
    setShowDateFilter(false);
    showToast("Date filter applied", "success");
  }, []);

  const clearDateFilter = useCallback(() => {
    setDateRange({ startDate: null, endDate: null });
    setShowDateFilter(false);
    showToast("Date filter cleared", "success");
  }, []);

  const getStatusColor = useCallback((status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "in_progress":
        return "bg-red-100 text-black-700 border-red-200";
      case "pending":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "cancelled":
        return "bg-red-100 text-black-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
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

  const displayActivities = useMemo(() => filteredActivities, [filteredActivities]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 lg:space-y-8 px-4 sm:px-6 py-4"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-2">
          Activity Management
        </h2>
        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
          Manage and track tasks assigned to Area Sales Managers
        </p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center flex-wrap"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setEditingTask(null);
            setShowAssignForm(true);
          }}
          className="bg-red-500 hover:bg-red-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 sm:gap-3 flex-1 sm:flex-none min-h-[52px]"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Assign New Task
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDateFilter(!showDateFilter)}
          className="bg-white border border-slate-300 hover:border-slate-400 text-slate-700 px-4 sm:px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 sm:gap-3 flex-1 sm:flex-none min-h-[52px]"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Filter by Date
          {dateRange.startDate && (
            <span className="bg-red-100 text-black-700 text-xs px-2 py-1 rounded-full flex-shrink-0">
              Active
            </span>
          )}
        </motion.button>

        {dateRange.startDate && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearDateFilter}
            className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-4 sm:px-6 py-3 rounded-xl font-semibold text-sm sm:text-base transition-all duration-200 flex items-center justify-center gap-2 sm:gap-3 flex-1 sm:flex-none min-h-[52px]"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear Filter
          </motion.button>
        )}
      </motion.div>

      {/* Date Range Display */}
      {dateRange.startDate && dateRange.endDate && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-xl p-4 text-center"
        >
          <p className="text-black-800 font-medium text-sm sm:text-base">
            Showing activities from{" "}
            <span className="font-bold">{formatDate(dateRange.startDate)}</span>{" "}
            to{" "}
            <span className="font-bold">{formatDate(dateRange.endDate)}</span>
            <span className="text-black-600 ml-2">
              ({filteredActivities.length} of {assignedActivities.length} tasks)
            </span>
          </p>
        </motion.div>
      )}

      {/* Activity History */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-xl p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
            Activity History
          </h3>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {displayActivities.length} tasks
            </span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={fetchAssignedActivities}
              disabled={fetchingActivities}
              className="text-slate-600 hover:text-slate-800 p-2 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-50"
              title="Refresh"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </motion.button>
          </div>
        </div>

        {fetchingActivities ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-slate-600">Loading activities...</p>
          </div>
        ) : displayActivities.length > 0 ? (
          <div className="space-y-4">
            {displayActivities.map((activity, index) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                index={index}
                loading={loading}
                onEdit={handleEditTask}
                onStatusUpdate={handleUpdateTaskStatus}
                onDelete={handleDeleteTask}
                getStatusColor={getStatusColor}
                formatDate={formatDate}
                formatDateTime={formatDateTime}
              />
            ))}
          </div>
        ) : (
          <EmptyState 
            hasDateFilter={!!dateRange.startDate}
            onAssignTask={() => setShowAssignForm(true)}
          />
        )}
      </motion.div>

      {/* Date Filter Modal */}
      <AnimatePresence>
        {showDateFilter && (
          <DateRangePicker
            onDateRangeSelect={handleDateRangeSelect}
            onClose={() => setShowDateFilter(false)}
          />
        )}
      </AnimatePresence>

      {/* Assign/Edit Task Form Popup */}
      <AnimatePresence>
        {(showAssignForm || editingTask) && (
          <AssignTaskFormPopup
            task={editingTask}
            onClose={() => {
              setShowAssignForm(false);
              setEditingTask(null);
            }}
            onSuccess={handleAssignSuccess}
          />
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <ToastNotification 
            message={toast.message} 
            type={toast.type} 
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Activity Card Component
const ActivityCard = memo(({ 
  activity, 
  index, 
  loading, 
  onEdit, 
  onStatusUpdate, 
  onDelete, 
  getStatusColor, 
  formatDate, 
  formatDateTime 
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="bg-slate-50 rounded-xl border border-slate-200 p-4 sm:p-6 hover:shadow-md transition-all duration-300"
  >
    <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="bg-red-100 text-black-700 border border-red-200 rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold">
            {activity.category_name || "General Task"}
          </span>
          <span
            className={`rounded-full px-2 sm:px-3 py-1 text-xs sm:text-sm font-semibold border ${getStatusColor(
              activity.status
            )}`}
          >
            {activity.status ? activity.status.replace("_", " ") : "pending"}
          </span>
          <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
            ID: {activity.id}
          </span>
        </div>

        <h4 className="text-lg font-bold text-slate-800 mb-2 break-words">
          {activity.title}
        </h4>

        <p className="text-slate-600 text-sm mb-4 line-clamp-2">
          {activity.details}
        </p>

        <ActivityMetadata 
          activity={activity}
          formatDate={formatDate}
        />

        <div className="mt-3 text-xs text-slate-500">
          Created: {formatDateTime(activity.created_at)}
          {activity.updated_at !== activity.created_at && (
            <span className="ml-2">
              • Updated: {formatDateTime(activity.updated_at)}
            </span>
          )}
        </div>
      </div>

      <ActivityActions 
        activity={activity}
        loading={loading}
        onEdit={onEdit}
        onStatusUpdate={onStatusUpdate}
        onDelete={onDelete}
        getStatusColor={getStatusColor}
      />
    </div>
  </motion.div>
));

// Metadata Component
const ActivityMetadata = memo(({ activity, formatDate }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 text-sm text-slate-600">
    <div className="flex items-center gap-2">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
      <div className="min-w-0">
        <div className="font-medium text-slate-800 truncate">
          {activity.asm_full_name || "Unassigned"}
        </div>
        <div className="text-xs text-slate-500">ASM</div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
      <div className="min-w-0">
        <div className="font-medium text-slate-800 truncate">
          {activity.zone_full_name || "No Zone"}
        </div>
        <div className="text-xs text-slate-500">Zone</div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <div>
        <div className="font-medium text-slate-800">
          {formatDate(activity.start_date)}
        </div>
        <div className="text-xs text-slate-500">Start Date</div>
      </div>
    </div>
    <div className="flex items-center gap-2">
      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <div className="font-medium text-slate-800">
          {formatDate(activity.end_date)}
        </div>
        <div className="text-xs text-slate-500">End Date</div>
      </div>
    </div>
  </div>
));

// Actions Component
const ActivityActions = memo(({ activity, loading, onEdit, onStatusUpdate, onDelete, getStatusColor }) => (
  <div className="flex flex-col gap-2 min-w-[140px] sm:min-w-[160px]">
    <div className="relative">
      <select
        value={activity.status || "pending"}
        onChange={(e) => onStatusUpdate(activity.id, e.target.value)}
        disabled={loading}
        className={`w-full border-2 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none cursor-pointer bg-white disabled:bg-slate-100 disabled:cursor-not-allowed ${getStatusColor(
          activity.status
        )}`}
      >
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <div className="absolute right-2 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>

    <div className="flex gap-2">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onEdit(activity)}
        disabled={loading}
        className="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        <span className="hidden xs:inline">Edit</span>
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onDelete(activity.id)}
        disabled={loading}
        className="bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
        title="Delete Task"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </motion.button>
    </div>
  </div>
));

// Empty State Component
const EmptyState = memo(({ hasDateFilter, onAssignTask }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200"
  >
    <div className="text-5xl mb-4">📋</div>
    <h3 className="text-xl font-semibold text-slate-800 mb-2">
      {hasDateFilter ? "No Activities Found" : "No Activities Yet"}
    </h3>
    <p className="text-slate-500 text-base mb-6 max-w-md mx-auto">
      {hasDateFilter
        ? "No activities found in the selected date range. Try adjusting your filters."
        : "Get started by assigning your first task to an Area Sales Manager"}
    </p>
    {!hasDateFilter && (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onAssignTask}
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        Assign First Task
      </motion.button>
    )}
  </motion.div>
));

// Toast Notification Component
const ToastNotification = memo(({ message, type }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 50 }}
    className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:right-4 sm:bottom-4 px-6 py-3 rounded-lg shadow-lg z-50 max-w-md mx-auto sm:mx-0 ${
      type === "success" ? "bg-green-500 text-white" : "bg-red-500 text-white"
    }`}
  >
    <div className="flex items-center gap-2 justify-center sm:justify-start">
      {type === "success" ? (
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
      <span className="font-medium text-sm sm:text-base text-center sm:text-left">
        {message}
      </span>
    </div>
  </motion.div>
));

// Assign Task Form Popup
function AssignTaskFormPopup({ task, onClose, onSuccess }) {
  const isEditing = !!task;

  const [assignForm, setAssignForm] = useState({
    asm_id: task?.zone_manager?.toString() || "",
    category_name: task?.category_name || "Daily Task",
    title: task?.title || "",
    details: task?.details || "",
    start_date: task?.start_date || "",
    end_date: task?.end_date || "",
    status: task?.status || "pending",
  });

  const [formErrors, setFormErrors] = useState({});
  const [asmList, setAsmList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingAsm, setFetchingAsm] = useState(false);
  const [selectedASM, setSelectedASM] = useState(null);
  const [asmError, setAsmError] = useState(null);

  useEffect(() => {
    fetchAsmList();
  }, []);

  useEffect(() => {
    if (task && asmList.length > 0) {
      const asm = asmList.find((a) => a.id === task.zone_manager?.toString());
      if (asm) {
        setSelectedASM(asm);
      }
    }
  }, [task, asmList]);

  const fetchAsmList = async () => {
    try {
      setFetchingAsm(true);
      setAsmError(null);
      const response = await activityApi.getAsmList();

      let asmArray = [];
      if (response && response.data && Array.isArray(response.data)) {
        asmArray = response.data;
      } else if (Array.isArray(response)) {
        asmArray = response;
      }

      const uniqueAsms = new Map();
      asmArray.forEach((task) => {
        if (task && task.asm_full_name) {
          const asmKey = `${task.asm_full_name}-${task.zone_manager}`;
          if (!uniqueAsms.has(asmKey)) {
            uniqueAsms.set(asmKey, {
              id: task.zone_manager.toString(),
              name: task.asm_full_name,
              zone: task.zone_full_name || "Unknown Zone",
              zone_manager: task.zone_manager,
            });
          }
        }
      });

      const finalAsmList = Array.from(uniqueAsms.values());
      setAsmList(finalAsmList);

      if (finalAsmList.length === 0) {
        setAsmError("No ASMs found in the system");
      }
    } catch (error) {
      console.error("❌ Error fetching ASM list:", error);
      setAsmError(error?.message || "Failed to fetch ASM list");
    } finally {
      setFetchingAsm(false);
    }
  };

  const getCurrentDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const validateForm = () => {
    const errors = {};
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);

    if (!assignForm.asm_id) errors.asm_id = "Please select an ASM";
    if (!assignForm.title.trim()) errors.title = "Task title is required";
    if (!assignForm.details.trim()) errors.details = "Task details are required";
    if (!assignForm.start_date) errors.start_date = "Start date is required";
    if (!assignForm.end_date) errors.end_date = "End date is required";
    if (!assignForm.status) errors.status = "Status is required";

    if (assignForm.start_date) {
      const startDate = new Date(assignForm.start_date);
      if (startDate < currentDate) errors.start_date = "Start date cannot be before today";
    }

    if (assignForm.end_date) {
      const endDate = new Date(assignForm.end_date);
      if (endDate < currentDate) errors.end_date = "End date cannot be before today";
    }

    if (assignForm.start_date && assignForm.end_date) {
      const startDate = new Date(assignForm.start_date);
      const endDate = new Date(assignForm.end_date);
      if (startDate > endDate) errors.end_date = "End date cannot be before start date";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "start_date" && value && assignForm.end_date) {
      const startDate = new Date(value);
      const endDate = new Date(assignForm.end_date);
      if (endDate < startDate) {
        setAssignForm((prev) => ({ ...prev, [name]: value, end_date: "" }));
      } else {
        setAssignForm((prev) => ({ ...prev, [name]: value }));
      }
    } else {
      setAssignForm((prev) => ({ ...prev, [name]: value }));
    }

    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleASMSelect = (e) => {
    const asmId = e.target.value;
    const asm = asmList.find((a) => a.id === asmId);

    if (asm) {
      setSelectedASM(asm);
      setAssignForm((prev) => ({ ...prev, asm_id: asm.id }));
      if (formErrors.asm_id) {
        setFormErrors((prev) => ({ ...prev, asm_id: "" }));
      }
    } else {
      setSelectedASM(null);
      setAssignForm((prev) => ({ ...prev, asm_id: "" }));
    }
  };

  const submitAssignment = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const taskData = {
        asm_id: parseInt(assignForm.asm_id),
        category_name: assignForm.category_name,
        title: assignForm.title.trim(),
        details: assignForm.details.trim(),
        start_date: assignForm.start_date,
        end_date: assignForm.end_date,
        status: assignForm.status,
      };

      if (isEditing) {
        await activityApi.updateTask(task.id, taskData);
      } else {
        await activityApi.createTask(taskData);
      }

      onSuccess();
    } catch (error) {
      console.error("❌ Error saving task:", error);
      alert(`Error: ${error.message || error.data?.message || "Failed to save task"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden mx-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-4 sm:p-6 text-white">
          <div className="flex justify-between items-start">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold mb-2 truncate">
                {isEditing ? "Edit Task" : "Assign Task to ASM"}
              </h2>
              <p className="text-black-100 text-sm sm:text-base">
                {isEditing ? "Update task details" : "Create and assign tasks to Area Sales Managers"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10 flex-shrink-0 ml-2"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto max-h-[calc(95vh-200px)] sm:max-h-[calc(90vh-200px)]">
          {asmError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-black-800 text-sm">
                <strong>Error:</strong> {asmError}
              </p>
            </div>
          )}

          {/* ASM Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Select Area Sales Manager *
            </label>
            <div className="relative">
              <select
                name="asm_id"
                value={assignForm.asm_id}
                onChange={handleASMSelect}
                disabled={fetchingAsm || asmList.length === 0}
                className={`w-full border-2 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white disabled:bg-slate-50 disabled:cursor-not-allowed ${
                  formErrors.asm_id ? "border-red-500" : "border-slate-200"
                }`}
              >
                <option value="">
                  {fetchingAsm ? "Loading ASM list..." : asmList.length === 0 ? "No ASM available" : "Choose ASM..."}
                </option>
                {asmList.map((asm) => (
                  <option key={asm.id} value={asm.id}>
                    {asm.name} - {asm.zone}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            {formErrors.asm_id && (
              <p className="mt-2 text-black-500 text-sm">{formErrors.asm_id}</p>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Task Title *
              </label>
              <input
                type="text"
                name="title"
                value={assignForm.title}
                onChange={handleInputChange}
                className={`w-full border-2 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 ${
                  formErrors.title ? "border-red-500" : "border-slate-200"
                }`}
                placeholder="Enter task title..."
              />
              {formErrors.title && (
                <p className="mt-1 text-black-500 text-sm">{formErrors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>
              <select
                name="category_name"
                value={assignForm.category_name}
                onChange={handleInputChange}
                className="w-full border-2 border-slate-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium"
              >
                <option value="Daily Task">Daily Task</option>
                <option value="Sales Target">Sales Target</option>
                <option value="Meeting">Meeting</option>
                <option value="Report">Report</option>
                <option value="Follow Up">Follow Up</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Status *
            </label>
            <select
              name="status"
              value={assignForm.status}
              onChange={handleInputChange}
              className={`w-full border-2 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium ${
                formErrors.status ? "border-red-500" : "border-slate-200"
              }`}
            >
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
            {formErrors.status && (
              <p className="mt-1 text-black-500 text-sm">{formErrors.status}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Task Details *
            </label>
            <textarea
              name="details"
              value={assignForm.details}
              onChange={handleInputChange}
              className={`w-full border-2 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 resize-none ${
                formErrors.details ? "border-red-500" : "border-slate-200"
              }`}
              rows="3"
              placeholder="Describe the task in detail..."
            />
            {formErrors.details && (
              <p className="mt-1 text-black-500 text-sm">{formErrors.details}</p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Start Date *
              </label>
              <input
                type="date"
                name="start_date"
                value={assignForm.start_date}
                onChange={handleInputChange}
                min={getCurrentDate()}
                className={`w-full border-2 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium ${
                  formErrors.start_date ? "border-red-500" : "border-slate-200"
                }`}
              />
              {formErrors.start_date && (
                <p className="mt-1 text-black-500 text-sm">{formErrors.start_date}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                End Date *
              </label>
              <input
                type="date"
                name="end_date"
                value={assignForm.end_date}
                onChange={handleInputChange}
                min={assignForm.start_date || getCurrentDate()}
                className={`w-full border-2 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium ${
                  formErrors.end_date ? "border-red-500" : "border-slate-200"
                }`}
              />
              {formErrors.end_date && (
                <p className="mt-1 text-black-500 text-sm">{formErrors.end_date}</p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 p-4 sm:p-6 bg-slate-50">
          <div className="flex flex-col sm:flex-row gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 sm:px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors font-medium order-2 sm:order-1"
            >
              Cancel
            </button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={submitAssignment}
              disabled={loading || asmList.length === 0}
              className="px-4 sm:px-6 py-2 bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white rounded-lg transition-colors font-medium flex items-center gap-2 justify-center order-1 sm:order-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm sm:text-base">
                    {isEditing ? "Updating..." : "Assigning..."}
                  </span>
                </>
              ) : (
                <span className="text-sm sm:text-base">
                  {isEditing ? "Update Task" : "Assign Task"}
                </span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AssignActivity;