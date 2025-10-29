// DailyActivities.js - Enhanced Professional Version
import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { activityApi } from "./activityApi";
import DateRangePicker from "./DateRangePicker";

function DailyActivities({ activities, setActivities }) {
  const [allTasks, setAllTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: new Date(),
    end: new Date(),
  });
  const [filters, setFilters] = useState({
    status: "all",
    category: "all",
    assignedBy: "all"
  });
  const [sortBy, setSortBy] = useState("newest");
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);

  useEffect(() => {
    fetchAllTasks();
  }, []);

  // Filter tasks based on date range and filters
  useEffect(() => {
    if (allTasks.length > 0) {
      filterTasksByDateRange();
    }
  }, [dateRange, allTasks, filters, sortBy]);

  const fetchAllTasks = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("Fetching all tasks...");

      const response = await activityApi.getTasks();

      if (response.status === "success") {
        setAllTasks(response.data);
        setActivities({
          ...activities,
          dailyTasks: response.data,
          dateRange,
        });
      } else {
        throw new Error(response.message || "Failed to fetch tasks");
      }
    } catch (err) {
      setError("Failed to fetch tasks: " + err.message);
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const filterTasksByDateRange = () => {
    const { start, end } = dateRange;
    
    if (!start || !end) {
      applyFiltersAndSort(allTasks);
      return;
    }

    // Normalize dates to start of day for comparison
    const startDate = new Date(start);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);

    console.log("Filtering tasks with date range:", { startDate, endDate });

    const filtered = allTasks.filter(task => {
      const taskStartDate = new Date(task.start_date);
      const taskEndDate = new Date(task.end_date);
      
      taskStartDate.setHours(0, 0, 0, 0);
      taskEndDate.setHours(23, 59, 59, 999);

      // Check if task date range overlaps with selected date range
      return (
        (taskStartDate <= endDate && taskEndDate >= startDate) ||
        (taskStartDate >= startDate && taskStartDate <= endDate) ||
        (taskEndDate >= startDate && taskEndDate <= endDate)
      );
    });

    applyFiltersAndSort(filtered);
  };

  const applyFiltersAndSort = (tasks) => {
    let filtered = tasks;

    // Apply status filter
    if (filters.status !== "all") {
      filtered = filtered.filter(task => task.status === filters.status);
    }

    // Apply category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(task => task.category_name === filters.category);
    }

    // Apply assigned by filter
    if (filters.assignedBy !== "all") {
      filtered = filtered.filter(task => task.asm_full_name === filters.assignedBy);
    }

    // Apply sorting
    filtered = sortTasks(filtered, sortBy);

    console.log(`Filtered ${filtered.length} tasks from ${allTasks.length} total tasks`);
    setFilteredTasks(filtered);
  };

  const sortTasks = (tasks, sortType) => {
    const sorted = [...tasks];
    switch (sortType) {
      case "newest":
        return sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      case "oldest":
        return sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
      case "priority":
        return sorted.sort((a, b) => {
          const priorityOrder = { pending: 0, in_progress: 1, completed: 2, cancelled: 3, read: 4 };
          return priorityOrder[a.status] - priorityOrder[b.status];
        });
      default:
        return sorted;
    }
  };

  const handleDateRangeSelect = (start, end) => {
    console.log("Date range selected:", { start, end });
    setDateRange({ start, end });
    setShowDatePicker(false);
  };

  const handleDateRangeClear = () => {
    const today = new Date();
    setDateRange({ start: today, end: today });
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSortChange = (value) => {
    setSortBy(value);
  };

  const formatDateRangeDisplay = () => {
    if (dateRange.start && dateRange.end) {
      const startStr = dateRange.start.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
      const endStr = dateRange.end.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      if (startStr === endStr) {
        return startStr;
      }
      return `${startStr} - ${endStr}`;
    }
    return "Select date range";
  };

  const markAsRead = async (taskId) => {
    try {
      await activityApi.markTaskAsRead(taskId);
      // Update local state to remove the notification indicator
      setAllTasks(
        allTasks.map((task) =>
          task.id === taskId ? { ...task, status: "read" } : task
        )
      );
    } catch (err) {
      console.error("Error marking task as read:", err);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      // Optimistically update the UI
      setAllTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === taskId ? { ...task, status: newStatus } : task
        )
      );

      // Call API to update status
      await activityApi.updateTaskStatus(taskId, newStatus);
      
      console.log(`Task ${taskId} status updated to ${newStatus}`);
    } catch (err) {
      console.error("Error updating task status:", err);
      // Revert optimistic update on error
      setAllTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === taskId ? { ...task, status: task.status } : task
        )
      );
    }
  };

  const handleViewDetails = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleCloseModal = () => {
    setShowTaskModal(false);
    setSelectedTask(null);
  };

  const isCustomRange =
    dateRange.start.toDateString() !== dateRange.end.toDateString() ||
    dateRange.start.toDateString() !== new Date().toDateString();

  // Get unique values for filters
  const uniqueCategories = useMemo(() => 
    [...new Set(allTasks.map(task => task.category_name).filter(Boolean))], 
    [allTasks]
  );
  
  const uniqueAssigners = useMemo(() => 
    [...new Set(allTasks.map(task => task.asm_full_name).filter(Boolean))], 
    [allTasks]
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage error={error} onRetry={fetchAllTasks} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <Header
        newTasksCount={filteredTasks.filter((task) => isNewTask(task)).length}
        dateRangeDisplay={formatDateRangeDisplay()}
        onDateRangeClick={() => setShowDatePicker(true)}
        onClearDateRange={handleDateRangeClear}
        showClear={isCustomRange}
        tasksCount={filteredTasks.length}
        totalTasksCount={allTasks.length}
      />

      {showDatePicker && (
        <DateRangePicker
          onDateRangeSelect={handleDateRangeSelect}
          onClose={() => setShowDatePicker(false)}
        />
      )}

      {/* KPI Dashboard */}
      <KPIDashboard tasks={filteredTasks} allTasks={allTasks} />

      {/* Filters & Sort */}
      <FilterSortBar
        filters={filters}
        sortBy={sortBy}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
        uniqueCategories={uniqueCategories}
        uniqueAssigners={uniqueAssigners}
      />

      <AnimatePresence>
        {filteredTasks.length > 0 ? (
          <TaskList 
            tasks={filteredTasks} 
            onMarkAsRead={markAsRead}
            onUpdateStatus={updateTaskStatus}
            onViewDetails={handleViewDetails}
          />
        ) : (
          <EmptyState dateRange={dateRange} />
        )}
      </AnimatePresence>

      <TasksSummary tasks={filteredTasks} />

      {/* Task Details Modal */}
      <AnimatePresence>
        {showTaskModal && selectedTask && (
          <TaskDetailsModal
            task={selectedTask}
            onClose={handleCloseModal}
            onUpdateStatus={updateTaskStatus}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// KPI Dashboard Component
function KPIDashboard({ tasks, allTasks }) {
  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "pending").length,
    inProgress: tasks.filter(t => t.status === "in_progress").length,
    completed: tasks.filter(t => t.status === "completed").length,
    cancelled: tasks.filter(t => t.status === "cancelled").length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === "completed").length / tasks.length) * 100) : 0,
    streak: calculateStreak(allTasks)
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-6"
    >
      <KPIStat
        icon="📊"
        value={stats.total}
        label="Total Tasks"
        color="from-blue-500 to-cyan-500"
      />
      <KPIStat
        icon="⏳"
        value={stats.pending}
        label="Pending"
        color="from-amber-500 to-orange-500"
      />
      <KPIStat
        icon="✅"
        value={`${stats.completionRate}%`}
        label="Completion"
        color="from-emerald-500 to-green-500"
      />
      <KPIStat
        icon="🔥"
        value={stats.streak}
        label="Day Streak"
        color="from-red-500 to-rose-500"
      />
    </motion.div>
  );
}

// KPI Stat Component
function KPIStat({ icon, value, label, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-soft hover:shadow-soft-hover transition-all duration-300 relative overflow-hidden group"
    >
      {/* Gradient accent */}
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${color} rounded-bl-full opacity-10 group-hover:opacity-20 transition-opacity duration-300`} />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
            <div className="text-gray-600 text-sm font-medium">{label}</div>
          </div>
          <motion.div 
            className="text-2xl"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            {icon}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

// Filter & Sort Bar Component
function FilterSortBar({ filters, sortBy, onFilterChange, onSortChange, uniqueCategories, uniqueAssigners }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 p-6 shadow-soft"
    >
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
        <div className="flex flex-wrap gap-4">
          {/* Status Filter */}
          <FilterSelect
            label="Status"
            value={filters.status}
            onChange={(value) => onFilterChange("status", value)}
            options={[
              { value: "all", label: "All Status" },
              { value: "pending", label: "Pending" },
              { value: "in_progress", label: "In Progress" },
              { value: "completed", label: "Completed" },
              { value: "cancelled", label: "Cancelled" }
            ]}
          />

          {/* Category Filter */}
          {uniqueCategories.length > 0 && (
            <FilterSelect
              label="Category"
              value={filters.category}
              onChange={(value) => onFilterChange("category", value)}
              options={[
                { value: "all", label: "All Categories" },
                ...uniqueCategories.map(cat => ({ value: cat, label: cat }))
              ]}
            />
          )}

          {/* Assigned By Filter */}
          {uniqueAssigners.length > 0 && (
            <FilterSelect
              label="Assigned By"
              value={filters.assignedBy}
              onChange={(value) => onFilterChange("assignedBy", value)}
              options={[
                { value: "all", label: "All Assigners" },
                ...uniqueAssigners.map(assigner => ({ value: assigner, label: assigner }))
              ]}
            />
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-sm font-medium">Sort by:</span>
          <motion.select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            whileHover={{ scale: 1.02 }}
            className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 shadow-soft"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority</option>
          </motion.select>
        </div>
      </div>
    </motion.div>
  );
}

// Filter Select Component
function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-500 text-sm font-medium hidden sm:block">{label}:</span>
      <motion.select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        whileHover={{ scale: 1.02 }}
        className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 shadow-soft min-w-[160px]"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </motion.select>
    </div>
  );
}

// Header Component
function Header({
  newTasksCount,
  dateRangeDisplay,
  onDateRangeClick,
  onClearDateRange,
  showClear,
  tasksCount,
  totalTasksCount,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-soft">
              <span className="text-white text-xl">📋</span>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">
                Daily Tasks
              </h2>
              {tasksCount > 0 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center px-3 py-1.5 rounded-xl text-sm font-medium bg-gray-100 text-gray-700 border border-gray-200 mt-1"
                >
                  {tasksCount} of {totalTasksCount} task{tasksCount !== 1 ? "s" : ""}
                </motion.span>
              )}
            </div>
          </motion.div>
          {newTasksCount > 0 && <NewTasksBadge count={newTasksCount} />}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {showClear && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={onClearDateRange}
            className="w-10 h-10 text-gray-500 hover:text-gray-700 transition-colors rounded-xl hover:bg-gray-100 flex items-center justify-center border border-gray-200 shadow-soft"
            title="Clear date range"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </motion.button>
        )}
        <DateRangeButton
          display={dateRangeDisplay}
          onClick={onDateRangeClick}
        />
      </div>
    </div>
  );
}

// DateRangeButton Component
function DateRangeButton({ display, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-2xl shadow-soft px-5 py-3.5 hover:shadow-soft-hover transition-all duration-200 flex items-center gap-3 min-w-[220px] justify-between group"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center shadow-soft">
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
        <span className="text-gray-700 text-sm font-medium group-hover:text-gray-900 transition-colors">
          {display}
        </span>
      </div>
      <svg
        className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors"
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
    </motion.button>
  );
}

// NewTasksBadge Component
function NewTasksBadge({ count }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="relative"
    >
      <span className="flex h-7 w-7">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-7 w-7 bg-gradient-to-br from-red-500 to-rose-600 text-white text-xs font-bold items-center justify-center shadow-soft border border-red-600">
          {count}
        </span>
      </span>
    </motion.div>
  );
}

// TaskList Component
function TaskList({ tasks, onMarkAsRead, onUpdateStatus, onViewDetails }) {
  return (
    <div className="grid gap-6">
      <AnimatePresence>
        {tasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            index={index}
            onMarkAsRead={onMarkAsRead}
            onUpdateStatus={onUpdateStatus}
            onViewDetails={onViewDetails}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// TaskItem Component
function TaskItem({ task, index, onMarkAsRead, onUpdateStatus, onViewDetails }) {
  const [isMarking, setIsMarking] = useState(false);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const isNew = isNewTask(task);

  const handleMarkAsRead = async () => {
    setIsMarking(true);
    await onMarkAsRead(task.id);
    setTimeout(() => setIsMarking(false), 1000);
  };

  const handleStatusChange = async (newStatus) => {
    setIsUpdatingStatus(true);
    await onUpdateStatus(task.id, newStatus);
    setIsUpdatingStatus(false);
  };

  const getStatusBorder = () => {
    switch (task.status) {
      case 'pending': return 'border-l-4 border-l-red-600';
      case 'in_progress': return 'border-l-4 border-l-orange-500';
      case 'completed': return 'border-l-4 border-l-emerald-500';
      case 'cancelled': return 'border-l-4 border-l-gray-400';
      default: return 'border-l-4 border-l-gray-300';
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2 }}
      className={`bg-white rounded-2xl border border-gray-100 shadow-soft hover:shadow-soft-hover transition-all duration-300 p-6 relative group overflow-hidden ${getStatusBorder()}`}
    >
      {/* Gradient accent */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-br from-red-50 to-rose-50 rounded-bl-full opacity-50 group-hover:opacity-70 transition-opacity duration-300" />
      
      {isNew && <NewTaskIndicator />}

      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
        <TaskContent task={task} />
        <TaskActions 
          task={task} 
          isNew={isNew} 
          isMarking={isMarking}
          isUpdatingStatus={isUpdatingStatus}
          onMarkAsRead={handleMarkAsRead}
          onStatusChange={handleStatusChange}
          onViewDetails={() => onViewDetails(task)}
        />
      </div>
    </motion.div>
  );
}

// TaskContent Component
function TaskContent({ task }) {
  const getCategoryIcon = (category) => {
    const iconMap = {
      'development': '💻',
      'design': '🎨',
      'meeting': '📅',
      'review': '👀',
      'documentation': '📝',
      'bug': '🐛',
      'feature': '⭐',
      'urgent': '🚨'
    };
    return iconMap[task.category_name?.toLowerCase()] || '📋';
  };

  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center shadow-soft">
            <span className="text-lg">{getCategoryIcon(task.category_name)}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">
              {task.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <StatusBadge status={task.status} />
              {isNewTask(task) && <NewLabel />}
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">{task.details}</p>

      <TaskMeta task={task} />
    </div>
  );
}

// TaskActions Component
function TaskActions({ 
  task, 
  isNew, 
  isMarking, 
  isUpdatingStatus, 
  onMarkAsRead, 
  onStatusChange, 
  onViewDetails 
}) {
  return (
    <div className="flex flex-col gap-4 lg:items-end">
      {/* Status Dropdown */}
      <div className="flex flex-col gap-2">
        <label className="text-xs text-gray-500 font-medium">Update Status:</label>
        <StatusDropdown 
          currentStatus={task.status} 
          onStatusChange={onStatusChange}
          disabled={isUpdatingStatus}
        />
      </div>

      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onViewDetails}
          className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover border border-red-600 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          View Details
        </motion.button>
        
        {isNew && (
          <motion.button
            whileHover={{ scale: isMarking ? 1 : 1.05 }}
            whileTap={{ scale: isMarking ? 1 : 0.95 }}
            onClick={onMarkAsRead}
            disabled={isMarking}
            className="bg-white hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {isMarking ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="flex items-center gap-1"
                >
                  ✅ Marked!
                </motion.span>
              ) : (
                <motion.span
                  key="mark"
                  initial={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  Mark as Read
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </div>
      
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <UserAvatar name={task.asm_full_name} />
        <span>
          Created: {new Date(task.created_at).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
      </div>
    </div>
  );
}

// StatusDropdown Component
function StatusDropdown({ currentStatus, onStatusChange, disabled }) {
  const statusOptions = [
    { value: "pending", label: "⏳ Pending", color: "text-red-600" },
    { value: "in_progress", label: "🔄 In Progress", color: "text-orange-500" },
    { value: "completed", label: "✅ Completed", color: "text-emerald-600" },
    { value: "cancelled", label: "❌ Cancelled", color: "text-gray-600" }
  ];

  const currentOption = statusOptions.find(opt => opt.value === currentStatus);

  return (
    <div className="relative">
      <motion.select
        value={currentStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        disabled={disabled}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        className={`bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 pr-10 appearance-none transition-all duration-200 shadow-soft ${currentOption?.color} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {statusOptions.map(option => (
          <option key={option.value} value={option.value} className={option.color}>
            {option.label}
          </option>
        ))}
      </motion.select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {disabled && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-50 rounded-xl">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border-b-2 border-red-600 rounded-full"
          />
        </div>
      )}
    </div>
  );
}

// TaskDetailsModal Component
function TaskDetailsModal({ task, onClose, onUpdateStatus }) {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setIsUpdatingStatus(true);
    await onUpdateStatus(task.id, newStatus);
    setIsUpdatingStatus(false);
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'development': '💻',
      'design': '🎨',
      'meeting': '📅',
      'review': '👀',
      'documentation': '📝',
      'bug': '🐛',
      'feature': '⭐',
      'urgent': '🚨'
    };
    return iconMap[task.category_name?.toLowerCase()] || '📋';
  };

  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-rose-700 p-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                <span className="text-2xl">{getCategoryIcon(task.category_name)}</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{task.title}</h2>
                <div className="flex items-center gap-3 mt-2">
                  <StatusBadge status={task.status} />
                  {isNewTask(task) && <NewLabel />}
                </div>
              </div>
            </div>
            <motion.button
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-colors border border-white/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Task Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Task Description
                </h3>
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-soft">
                  <p className="text-gray-700 leading-relaxed">{task.details}</p>
                </div>
              </div>

              {/* Status Update */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Update Status
                </h3>
                <div className="flex items-center gap-4">
                  <StatusDropdown 
                    currentStatus={task.status} 
                    onStatusChange={handleStatusChange}
                    disabled={isUpdatingStatus}
                  />
                  {isUpdatingStatus && (
                    <span className="text-sm text-gray-500">Updating...</span>
                  )}
                </div>
              </div>

              {/* Comments Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Comments & Updates
                </h3>
                <TaskComments task={task} />
              </div>
            </div>

            {/* Sidebar - Task Metadata */}
            <div className="space-y-6">
              {/* Task Information */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-soft">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Task Information
                </h3>
                <div className="space-y-4">
                  <InfoItem label="Category" value={task.category_name} icon="📁" />
                  <InfoItem label="Start Date" value={formatDate(task.start_date)} icon="📅" />
                  <InfoItem label="End Date" value={formatDate(task.end_date)} icon="⏰" />
                  <InfoItem label="Created" value={formatDateTime(task.created_at)} icon="🕒" />
                  {task.updated_at && (
                    <InfoItem label="Last Updated" value={formatDateTime(task.updated_at)} icon="✏️" />
                  )}
                </div>
              </div>

              {/* Assignment Information */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-soft">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Assignment
                </h3>
                <div className="space-y-4">
                  <UserInfoItem 
                    label="Assigned By" 
                    name={task.asm_full_name} 
                    role="ASM"
                  />
                  <UserInfoItem 
                    label="Zone Manager" 
                    name={task.zone_full_name} 
                    role="ZM"
                  />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-soft">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover"
                  >
                    Add Comment
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover border border-gray-200"
                  >
                    Attach File
                  </motion.button>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-white hover:bg-gray-50 text-gray-700 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover border border-gray-200"
                  >
                    Share Task
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// InfoItem Component for Modal
function InfoItem({ label, value, icon }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-lg">{icon}</span>
        <span className="text-sm text-gray-600">{label}:</span>
      </div>
      <span className="text-sm font-medium text-gray-900">{value || 'N/A'}</span>
    </div>
  );
}

// UserInfoItem Component for Modal
function UserInfoItem({ label, name, role }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-600">{label}:</span>
        <span className="text-xs bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-2 py-1 rounded-full font-medium">
          {role}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <UserAvatar name={name} />
        <span className="text-sm font-medium text-gray-900">{name || 'N/A'}</span>
      </div>
    </div>
  );
}

// UserAvatar Component
function UserAvatar({ name }) {
  const initials = name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : '??';
  
  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className="relative group"
      title={name ? `Assigned by ${name}` : 'Unknown'}
    >
      <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-rose-600 rounded-xl flex items-center justify-center text-white text-xs font-bold shadow-soft border border-red-600">
        {initials}
      </div>
    </motion.div>
  );
}

// TaskComments Component
function TaskComments({ task }) {
  // Mock comments data - replace with actual API data
  const mockComments = [
    { id: 1, user: 'John Doe', comment: 'Please complete this by EOD', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    { id: 2, user: 'You', comment: 'Working on it now', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {mockComments.map(comment => (
          <motion.div 
            key={comment.id} 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-200 shadow-soft"
          >
            <UserAvatar name={comment.user} />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-medium text-gray-900">{comment.user}</span>
                <span className="text-gray-400 text-xs">
                  {comment.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{comment.comment}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="flex gap-3">
        <motion.input
          type="text"
          placeholder="Add a comment..."
          whileFocus={{ scale: 1.02 }}
          className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 transition-all duration-200 shadow-soft"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover"
        >
          Post
        </motion.button>
      </div>
    </div>
  );
}

// TaskMeta Component
function TaskMeta({ task }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
        <MetaItem label="Start Date" value={formatDate(task.start_date)} />
        <MetaItem label="End Date" value={formatDate(task.end_date)} />
        <MetaItem label="Assigned By" value={task.asm_full_name} />
        <MetaItem label="Zone Manager" value={task.zone_full_name} />
      </div>

      {task.category_name && (
        <div className="mt-4">
          <span className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-xl text-xs font-medium border border-gray-200 shadow-soft">
            Category: {task.category_name}
          </span>
        </div>
      )}
    </>
  );
}

// MetaItem Component
function MetaItem({ label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-gray-500 text-xs font-medium">{label}:</span>
      <span className="font-medium text-gray-700 text-sm">{value}</span>
    </div>
  );
}

// StatusBadge Component
function StatusBadge({ status }) {
  const statusConfig = {
    pending: {
      color: "bg-red-50 text-red-800 border-red-200",
      icon: "⏳",
      label: "Pending",
    },
    completed: {
      color: "bg-emerald-50 text-emerald-800 border-emerald-200",
      icon: "✅",
      label: "Completed",
    },
    in_progress: {
      color: "bg-orange-50 text-orange-800 border-orange-200",
      icon: "🔄",
      label: "In Progress",
    },
    cancelled: {
      color: "bg-gray-50 text-gray-800 border-gray-200",
      icon: "❌",
      label: "Cancelled",
    },
    read: {
      color: "bg-gray-50 text-gray-800 border-gray-200",
      icon: "📋",
      label: "Read",
    },
  };

  const config = statusConfig[status] || statusConfig.read;

  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border shadow-soft ${config.color}`}
    >
      {config.icon} {config.label}
    </motion.span>
  );
}

// NewTaskIndicator Component
function NewTaskIndicator() {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="absolute -top-2 -right-2"
    >
      <span className="flex h-5 w-5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-5 w-5 bg-gradient-to-br from-red-500 to-rose-600 shadow-soft border border-red-600"></span>
      </span>
    </motion.div>
  );
}

// NewLabel Component
function NewLabel() {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="bg-gradient-to-br from-red-500 to-rose-600 text-white px-3 py-1 rounded-xl text-xs font-medium shadow-soft border border-red-600"
    >
      NEW
    </motion.span>
  );
}

// TasksSummary Component
function TasksSummary({ tasks }) {
  const stats = {
    total: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
    cancelled: tasks.filter((t) => t.status === "cancelled").length,
  };

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl p-8 border border-gray-100 shadow-soft relative overflow-hidden"
    >
      {/* Gradient accent */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-br from-red-50 to-rose-50 rounded-bl-full" />
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Tasks Summary</h3>
          <p className="text-gray-600 text-sm">
            {completionRate}% completed • {stats.pending} pending • {stats.cancelled} cancelled
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatBox value={stats.total} label="Total" />
          <StatBox value={stats.pending} label="Pending" />
          <StatBox value={stats.inProgress} label="In Progress" />
          <StatBox value={stats.completed} label="Completed" />
        </div>
      </div>

      {/* Progress Bar */}
      {stats.total > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-6 relative z-10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-red-500 to-rose-600 rounded-full shadow-sm"
          />
        </div>
      )}
    </motion.div>
  );
}

// StatBox Component
function StatBox({ value, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="text-center p-4 bg-white rounded-2xl border border-gray-200 shadow-soft hover:shadow-soft-hover transition-all duration-300"
    >
      <div className="text-xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-gray-600 text-xs font-medium">{label}</div>
    </motion.div>
  );
}

// LoadingSpinner Component
function LoadingSpinner() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col justify-center items-center py-20 space-y-6"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="rounded-full h-14 w-14 border-b-2 border-red-600 shadow-soft"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-gray-600 text-sm"
      >
        Loading tasks...
      </motion.p>
    </motion.div>
  );
}

// ErrorMessage Component
function ErrorMessage({ error, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-soft"
    >
      <div className="text-red-600 mb-6 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-4 shadow-soft border border-red-200"
        >
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </motion.div>
        <span className="font-medium text-lg">{error}</span>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRetry}
        className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 shadow-soft hover:shadow-soft-hover border border-red-600"
      >
        Try Again
      </motion.button>
    </motion.div>
  );
}

// EmptyState Component
function EmptyState({ dateRange }) {
  const isCustomRange =
    dateRange.start.toDateString() !== dateRange.end.toDateString();
  const isToday =
    dateRange.start.toDateString() === new Date().toDateString() &&
    dateRange.end.toDateString() === new Date().toDateString();

  let message, subMessage;

  if (isToday) {
    message = "No Tasks for Today";
    subMessage = "You're all caught up! No tasks assigned for today.";
  } else if (isCustomRange) {
    message = "No Tasks Found";
    subMessage = `No tasks assigned for the selected date range (${formatDateRangeDisplay(
      dateRange
    )}).`;
  } else {
    message = "No Tasks Assigned";
    subMessage = "You don't have any tasks assigned for the selected date.";
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-center py-20 bg-white rounded-2xl border border-gray-200 shadow-soft"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-7xl mb-6"
      >
        📋
      </motion.div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{message}</h3>
      <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
        {subMessage}
      </p>
    </motion.div>
  );
}

// Utility functions
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateRangeDisplay(dateRange) {
  if (dateRange.start && dateRange.end) {
    const startStr = dateRange.start.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const endStr = dateRange.end.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    if (startStr === endStr) {
      return startStr;
    }
    return `${startStr} - ${endStr}`;
  }
  return "";
}

function isNewTask(task) {
  return (
    task.status === "pending" &&
    new Date(task.created_at) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  );
}

function calculateStreak(tasks) {
  // Simple streak calculation based on consecutive days with completed tasks
  const completedDates = tasks
    .filter(task => task.status === 'completed')
    .map(task => new Date(task.updated_at).toDateString());
  
  const uniqueDates = [...new Set(completedDates)];
  uniqueDates.sort((a, b) => new Date(b) - new Date(a));
  
  let streak = 0;
  let currentDate = new Date();
  
  for (let i = 0; i < uniqueDates.length; i++) {
    const taskDate = new Date(uniqueDates[i]);
    if (taskDate.toDateString() === currentDate.toDateString()) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
}

export default DailyActivities;