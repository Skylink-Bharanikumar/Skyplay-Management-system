import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FSEActivities() {
  const [activeTab, setActiveTab] = useState("assigned");
  const [allActivities, setAllActivities] = useState([]);
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState({
    start: new Date(),
    end: new Date(),
  });
  const [filters, setFilters] = useState({
    status: "all",
    priority: "all",
    assignedBy: "all"
  });
  const [sortBy, setSortBy] = useState("newest");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showActivityModal, setShowActivityModal] = useState(false);

  // Mock data for FSE activities assigned by Technical Managers
  const mockActivities = [
    {
      id: 1,
      title: "Field Equipment Installation - Client Site",
      description: "Install and configure network equipment at client's premises including routers, switches, and access points",
      category: "installation",
      priority: "high",
      status: "pending",
      assignedBy: "Technical Manager - Rajesh Kumar",
      assignedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      estimatedHours: 6,
      completionPercentage: 0,
      type: "field_work",
      location: "Downtown Office",
      client: "ABC Corporation",
      equipment: ["Router", "Switch", "Access Points"]
    },
    {
      id: 2,
      title: "Emergency Network Outage Resolution",
      description: "Immediate response to network outage affecting multiple clients in the business district",
      category: "emergency",
      priority: "urgent",
      status: "in_progress",
      assignedBy: "Technical Manager - Priya Sharma",
      assignedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 0 * 24 * 60 * 60 * 1000),
      estimatedHours: 8,
      completionPercentage: 60,
      type: "emergency",
      location: "Business District",
      client: "Multiple Clients",
      equipment: ["Troubleshooting Kit", "Fiber Optic Tools"]
    },
    {
      id: 3,
      title: "Quarterly Maintenance - Industrial Area",
      description: "Scheduled quarterly maintenance and performance check for industrial zone network infrastructure",
      category: "maintenance",
      priority: "medium",
      status: "completed",
      assignedBy: "Technical Manager - Amit Patel",
      assignedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      estimatedHours: 5,
      completionPercentage: 100,
      type: "scheduled",
      location: "Industrial Zone",
      client: "Manufacturing Units",
      equipment: ["Testing Equipment", "Maintenance Tools"]
    },
    {
      id: 4,
      title: "New Client Site Survey and Assessment",
      description: "Conduct site survey and technical assessment for new enterprise client network deployment",
      category: "survey",
      priority: "medium",
      status: "in_progress",
      assignedBy: "Technical Manager - Suresh Reddy",
      assignedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
      estimatedHours: 4,
      completionPercentage: 30,
      type: "assessment",
      location: "Tech Park",
      client: "Startup XYZ",
      equipment: ["Survey Tools", "Measurement Devices"]
    },
    {
      id: 5,
      title: "Fiber Optic Cable Repair - Residential Area",
      description: "Repair damaged fiber optic cables affecting residential connectivity in sector 15",
      category: "repair",
      priority: "high",
      status: "pending",
      assignedBy: "Technical Manager - Rajesh Kumar",
      assignedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      estimatedHours: 7,
      completionPercentage: 0,
      type: "repair",
      location: "Sector 15",
      client: "Residential Customers",
      equipment: ["Fiber Splicing Machine", "OTDR"]
    }
  ];

  useEffect(() => {
    fetchActivities();
  }, []);

  useEffect(() => {
    if (allActivities.length > 0) {
      filterActivitiesByDateRange();
    }
  }, [dateRange, allActivities, filters, sortBy]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulate API call
      setTimeout(() => {
        setAllActivities(mockActivities);
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError("Failed to fetch activities: " + err.message);
      console.error("Error fetching activities:", err);
      setLoading(false);
    }
  };

  const filterActivitiesByDateRange = () => {
    const { start, end } = dateRange;
    
    if (!start || !end) {
      applyFiltersAndSort(allActivities);
      return;
    }

    const startDate = new Date(start);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);

    const filtered = allActivities.filter(activity => {
      const activityDate = new Date(activity.assignedDate);
      return activityDate >= startDate && activityDate <= endDate;
    });

    applyFiltersAndSort(filtered);
  };

  const applyFiltersAndSort = (activities) => {
    let filtered = activities;

    // Apply status filter
    if (filters.status !== "all") {
      filtered = filtered.filter(activity => activity.status === filters.status);
    }

    // Apply priority filter
    if (filters.priority !== "all") {
      filtered = filtered.filter(activity => activity.priority === filters.priority);
    }

    // Apply assigned by filter
    if (filters.assignedBy !== "all") {
      filtered = filtered.filter(activity => activity.assignedBy === filters.assignedBy);
    }

    // Apply sorting
    filtered = sortActivities(filtered, sortBy);

    setFilteredActivities(filtered);
  };

  const sortActivities = (activities, sortType) => {
    const sorted = [...activities];
    switch (sortType) {
      case "newest":
        return sorted.sort((a, b) => new Date(b.assignedDate) - new Date(a.assignedDate));
      case "oldest":
        return sorted.sort((a, b) => new Date(a.assignedDate) - new Date(b.assignedDate));
      case "priority":
        const priorityOrder = { low: 0, medium: 1, high: 2, urgent: 3 };
        return sorted.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
      case "dueDate":
        return sorted.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
      default:
        return sorted;
    }
  };

  const handleDateRangeSelect = (start, end) => {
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

  const updateActivityStatus = async (activityId, newStatus) => {
    setAllActivities(prevActivities =>
      prevActivities.map(activity =>
        activity.id === activityId ? { ...activity, status: newStatus } : activity
      )
    );
  };

  const updateCompletionPercentage = async (activityId, percentage) => {
    setAllActivities(prevActivities =>
      prevActivities.map(activity =>
        activity.id === activityId ? { ...activity, completionPercentage: percentage } : activity
      )
    );
  };

  const handleViewDetails = (activity) => {
    setSelectedActivity(activity);
    setShowActivityModal(true);
  };

  const handleCloseModal = () => {
    setShowActivityModal(false);
    setSelectedActivity(null);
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

  const isCustomRange =
    dateRange.start.toDateString() !== dateRange.end.toDateString() ||
    dateRange.start.toDateString() !== new Date().toDateString();

  // Get unique values for filters
  const uniqueAssigners = useMemo(() => 
    [...new Set(allActivities.map(activity => activity.assignedBy).filter(Boolean))], 
    [allActivities]
  );

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 sm:p-8"
      >
        <div className="max-w-10xl mx-auto">
          <Header />
          <div className="flex flex-col justify-center items-center py-16 space-y-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="rounded-full h-12 w-12 border-b-2 border-red-600"
            />
            <p className="text-gray-600 text-sm">Loading activities...</p>
          </div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 sm:p-8"
      >
        <div className="max-w-10xl mx-auto">
          <Header />
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <div className="text-red-600 mb-4 flex flex-col items-center">
              <svg
                className="w-12 h-12 text-red-600 mb-3"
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
              <span className="font-medium">{error}</span>
            </div>
            <button
              onClick={fetchActivities}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl font-medium transition-all duration-200 shadow-sm hover:shadow-md border border-red-600"
            >
              Try Again
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 sm:p-8"
    >
      <div className="max-w-10xl mx-auto">
        <Header />
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
        >
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {activeTab === "assigned" && (
                <motion.div
                  key="assigned"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <AssignedActivities
                    activities={filteredActivities}
                    allActivities={allActivities}
                    dateRange={dateRange}
                    filters={filters}
                    sortBy={sortBy}
                    onDateRangeClick={() => setShowDatePicker(true)}
                    onClearDateRange={handleDateRangeClear}
                    showClear={isCustomRange}
                    dateRangeDisplay={formatDateRangeDisplay()}
                    onFilterChange={handleFilterChange}
                    onSortChange={handleSortChange}
                    onUpdateStatus={updateActivityStatus}
                    onUpdateCompletion={updateCompletionPercentage}
                    onViewDetails={handleViewDetails}
                    uniqueAssigners={uniqueAssigners}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Activity Details Modal */}
        <AnimatePresence>
          {showActivityModal && selectedActivity && (
            <ActivityDetailsModal
              activity={selectedActivity}
              onClose={handleCloseModal}
              onUpdateStatus={updateActivityStatus}
              onUpdateCompletion={updateCompletionPercentage}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Header Component
function Header() {
  return (
    <motion.div
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="mb-8"
    >
      <motion.h1 
        className="text-4xl md:text-5xl font-bold text-gray-800 mb-3 mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        FSE{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
          Activities
          <motion.span 
            className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
        </span>
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-slate-600 text-lg sm:text-xl"
      >
        Manage field service activities assigned by Technical Managers
      </motion.p>
    </motion.div>
  );
}

// Tab Navigation Component
function TabNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { key: "assigned", label: "🔧 Field Activities" },
  ];

  return (
    <div className="flex flex-wrap border-b border-slate-200 bg-slate-50/80 backdrop-blur-sm">
      {tabs.map((tab) => (
        <motion.button
          key={tab.key}
          whileHover={{ backgroundColor: "rgba(248, 250, 252, 0.9)" }}
          whileTap={{ scale: 0.98 }}
          className={`flex-1 min-w-[50%] sm:min-w-0 px-4 sm:px-6 py-4 font-medium text-sm sm:text-base transition-all duration-200 relative group ${
            activeTab === tab.key
              ? "text-red-600 bg-white"
              : "text-slate-600 hover:text-slate-800"
          }`}
          onClick={() => setActiveTab(tab.key)}
        >
          {activeTab === tab.key && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"
            />
          )}
          <span className="flex items-center justify-center gap-2">
            {tab.label}
          </span>
          <motion.div 
            className={`absolute inset-0 rounded-lg transition-all duration-200 ${
              activeTab === tab.key ? "bg-red-50/50" : "group-hover:bg-slate-100/50"
            }`}
            initial={false}
          />
        </motion.button>
      ))}
    </div>
  );
}

// Assigned Activities Component
function AssignedActivities({
  activities,
  allActivities,
  dateRange,
  filters,
  sortBy,
  onDateRangeClick,
  onClearDateRange,
  showClear,
  dateRangeDisplay,
  onFilterChange,
  onSortChange,
  onUpdateStatus,
  onUpdateCompletion,
  onViewDetails,
  uniqueAssigners
}) {
  const stats = {
    total: activities.length,
    pending: activities.filter(a => a.status === "pending").length,
    inProgress: activities.filter(a => a.status === "in_progress").length,
    completed: activities.filter(a => a.status === "completed").length,
    urgent: activities.filter(a => a.priority === "urgent").length,
    completionRate: activities.length > 0 ? 
      Math.round((activities.filter(a => a.status === "completed").length / activities.length) * 100) : 0
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.h2
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-2xl sm:text-3xl font-semibold text-gray-900"
          >
            Field Service Activities
          </motion.h2>
          {stats.urgent > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200"
            >
              🔥 {stats.urgent} Urgent
            </motion.span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {showClear && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={onClearDateRange}
              className="p-2 text-gray-500 hover:text-gray-700 transition-colors rounded-lg hover:bg-gray-100"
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

      {/* KPI Dashboard */}
      <KPIDashboard stats={stats} />

      {/* Filters & Sort */}
      <FilterSortBar
        filters={filters}
        sortBy={sortBy}
        onFilterChange={onFilterChange}
        onSortChange={onSortChange}
        uniqueAssigners={uniqueAssigners}
      />

      {/* Activities List */}
      <AnimatePresence>
        {activities.length > 0 ? (
          <ActivitiesList 
            activities={activities} 
            onUpdateStatus={onUpdateStatus}
            onUpdateCompletion={onUpdateCompletion}
            onViewDetails={onViewDetails}
          />
        ) : (
          <EmptyState dateRange={dateRange} />
        )}
      </AnimatePresence>

      {/* Activities Summary */}
      <ActivitiesSummary activities={activities} />
    </motion.div>
  );
}

// KPI Dashboard Component
function KPIDashboard({ stats }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      <KPIStat
        icon="🔧"
        value={stats.total}
        label="Total Activities"
      />
      <KPIStat
        icon="⏳"
        value={stats.pending}
        label="Pending"
      />
      <KPIStat
        icon="✅"
        value={`${stats.completionRate}%`}
        label="Completion"
      />
      <KPIStat
        icon="🚨"
        value={stats.urgent}
        label="Urgent"
      />
    </motion.div>
  );
}

// KPI Stat Component
function KPIStat({ icon, value, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <div className="absolute top-0 right-0 w-16 h-16 bg-red-50 rounded-bl-full" />
      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
            <div className="text-gray-600 text-sm font-medium">{label}</div>
          </div>
          <div className="text-2xl">{icon}</div>
        </div>
      </div>
    </motion.div>
  );
}

// Filter & Sort Bar Component
function FilterSortBar({ filters, sortBy, onFilterChange, onSortChange, uniqueAssigners }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-wrap gap-3">
          {/* Status Filter */}
          <FilterSelect
            label="Status"
            value={filters.status}
            onChange={(value) => onFilterChange("status", value)}
            options={[
              { value: "all", label: "All Status" },
              { value: "pending", label: "Pending" },
              { value: "in_progress", label: "In Progress" },
              { value: "completed", label: "Completed" }
            ]}
          />

          {/* Priority Filter */}
          <FilterSelect
            label="Priority"
            value={filters.priority}
            onChange={(value) => onFilterChange("priority", value)}
            options={[
              { value: "all", label: "All Priorities" },
              { value: "urgent", label: "Urgent" },
              { value: "high", label: "High" },
              { value: "medium", label: "Medium" },
              { value: "low", label: "Low" }
            ]}
          />

          {/* Assigned By Filter */}
          {uniqueAssigners.length > 0 && (
            <FilterSelect
              label="Assigned By"
              value={filters.assignedBy}
              onChange={(value) => onFilterChange("assignedBy", value)}
              options={[
                { value: "all", label: "All Technical Managers" },
                ...uniqueAssigners.map(assigner => ({ value: assigner, label: assigner }))
              ]}
            />
          )}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 text-sm font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
      </div>
    </motion.div>
  );
}

// Filter Select Component
function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-gray-500 text-sm font-medium hidden sm:block">{label}:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent min-w-[140px]"
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// DateRangeButton Component
function DateRangeButton({ display, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-xl shadow-sm px-4 py-3 hover:shadow-md transition-all duration-200 flex items-center gap-3 min-w-[200px] justify-between group"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <div className="flex items-center gap-2">
        <svg
          className="w-4 h-4 text-gray-500 group-hover:text-red-600 transition-colors"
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

// ActivitiesList Component
function ActivitiesList({ activities, onUpdateStatus, onUpdateCompletion, onViewDetails }) {
  return (
    <div className="grid gap-6">
      <AnimatePresence>
        {activities.map((activity, index) => (
          <ActivityItem
            key={activity.id}
            activity={activity}
            index={index}
            onUpdateStatus={onUpdateStatus}
            onUpdateCompletion={onUpdateCompletion}
            onViewDetails={onViewDetails}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// ActivityItem Component
function ActivityItem({ activity, index, onUpdateStatus, onUpdateCompletion, onViewDetails }) {
  const getCategoryIcon = (category) => {
    const iconMap = {
      'installation': '🛠️',
      'emergency': '🚨',
      'maintenance': '🔧',
      'survey': '📊',
      'repair': '🔩',
      'inspection': '👁️'
    };
    return iconMap[activity.category] || '📍';
  };

  const getStatusBorder = () => {
    switch (activity.status) {
      case 'pending': return 'border-l-4 border-l-red-600';
      case 'in_progress': return 'border-l-4 border-l-red-500';
      case 'completed': return 'border-l-4 border-l-red-400';
      default: return 'border-l-4 border-l-gray-300';
    }
  };

  const getPriorityBadge = (priority) => {
    const config = {
      urgent: { color: 'bg-red-100 text-red-800 border-red-200', label: '🚨 Urgent' },
      high: { color: 'bg-orange-100 text-orange-800 border-orange-200', label: '🔴 High' },
      medium: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: '🟡 Medium' },
      low: { color: 'bg-green-100 text-green-800 border-green-200', label: '🟢 Low' }
    };
    return config[priority] || config.medium;
  };

  const priorityBadge = getPriorityBadge(activity.priority);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -2 }}
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 p-6 relative group overflow-hidden ${getStatusBorder()}`}
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      {/* Red accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full" />
      
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 relative z-10">
        {/* Activity Content */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">{getCategoryIcon(activity.category)}</span>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-800 transition-colors">
                {activity.title}
              </h3>
            </div>
            <StatusBadge status={activity.status} />
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${priorityBadge.color}`}>
              {priorityBadge.label}
            </span>
          </div>

          <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">{activity.description}</p>

          {/* Field Specific Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {activity.location && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">📍</span>
                <span className="text-gray-700 font-medium">Location:</span>
                <span className="text-gray-600">{activity.location}</span>
              </div>
            )}
            {activity.client && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500">🏢</span>
                <span className="text-gray-700 font-medium">Client:</span>
                <span className="text-gray-600">{activity.client}</span>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          {activity.status === 'in_progress' && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="font-medium text-gray-900">{activity.completionPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${activity.completionPercentage}%` }}
                  transition={{ duration: 0.8 }}
                  className="h-full bg-red-600 rounded-full shadow-sm"
                />
              </div>
            </div>
          )}

          {/* Activity Meta */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <MetaItem label="Assigned By" value={activity.assignedBy} />
            <MetaItem label="Assigned Date" value={formatDate(activity.assignedDate)} />
            <MetaItem label="Due Date" value={formatDate(activity.dueDate)} />
            <MetaItem label="Est. Hours" value={`${activity.estimatedHours}h`} />
          </div>

          {activity.category && (
            <div className="mt-3">
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium border border-gray-200">
                Category: {activity.category}
              </span>
            </div>
          )}
        </div>

        {/* Activity Actions */}
        <div className="flex flex-col gap-3 lg:items-end">
          {/* Status Dropdown */}
          <div className="flex flex-col gap-2">
            <label className="text-xs text-gray-500 font-medium">Update Status:</label>
            <StatusDropdown 
              currentStatus={activity.status} 
              onStatusChange={(newStatus) => onUpdateStatus(activity.id, newStatus)}
            />
          </div>

          {/* Progress Slider for in-progress activities */}
          {activity.status === 'in_progress' && (
            <div className="flex flex-col gap-2 min-w-[200px]">
              <label className="text-xs text-gray-500 font-medium">Update Progress:</label>
              <input
                type="range"
                min="0"
                max="100"
                value={activity.completionPercentage}
                onChange={(e) => onUpdateCompletion(activity.id, parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          )}

          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewDetails(activity)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md border border-red-600 flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View Details
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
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
      color: "bg-green-50 text-green-800 border-green-200",
      icon: "✅",
      label: "Completed",
    },
    in_progress: {
      color: "bg-orange-50 text-orange-800 border-orange-200",
      icon: "🔄",
      label: "In Progress",
    }
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${config.color}`}
    >
      {config.icon} {config.label}
    </span>
  );
}

// StatusDropdown Component
function StatusDropdown({ currentStatus, onStatusChange }) {
  const statusOptions = [
    { value: "pending", label: "⏳ Pending", color: "text-red-600" },
    { value: "in_progress", label: "🔄 In Progress", color: "text-orange-500" },
    { value: "completed", label: "✅ Completed", color: "text-green-600" }
  ];

  const currentOption = statusOptions.find(opt => opt.value === currentStatus);

  return (
    <div className="relative">
      <select
        value={currentStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        className={`bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent pr-8 appearance-none cursor-pointer ${currentOption?.color}`}
      >
        {statusOptions.map(option => (
          <option key={option.value} value={option.value} className={option.color}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

// MetaItem Component
function MetaItem({ label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-gray-500 text-xs font-medium">{label}:</span>
      <span className="font-medium text-gray-700 text-sm">{value}</span>
    </div>
  );
}

// ActivitiesSummary Component
function ActivitiesSummary({ activities }) {
  const stats = {
    total: activities.length,
    pending: activities.filter((a) => a.status === "pending").length,
    inProgress: activities.filter((a) => a.status === "in_progress").length,
    completed: activities.filter((a) => a.status === "completed").length,
  };

  const completionRate =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full" />
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Field Activities Summary</h3>
          <p className="text-gray-600 text-sm">
            {completionRate}% completed • {stats.pending} pending • {stats.inProgress} in progress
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
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4 relative z-10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 1, delay: 0.6 }}
            className="h-full bg-red-600 rounded-full shadow-sm"
          />
        </div>
      )}
    </motion.div>
  );
}

// StatBox Component
function StatBox({ value, label }) {
  return (
    <div className="text-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="text-xl font-bold text-gray-900">{value}</div>
      <div className="text-gray-600 text-xs font-medium">{label}</div>
    </div>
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
    message = "No Field Activities for Today";
    subMessage = "You're all caught up! No field activities assigned for today.";
  } else if (isCustomRange) {
    message = "No Field Activities Found";
    subMessage = `No field activities assigned for the selected date range.`;
  } else {
    message = "No Field Activities Assigned";
    subMessage = "You don't have any field activities assigned for the selected date.";
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-center py-16 bg-white rounded-2xl border border-gray-200"
      style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F5F5F7 100%)'
      }}
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-6xl mb-4"
      >
        🔧
      </motion.div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{message}</h3>
      <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
        {subMessage}
      </p>
    </motion.div>
  );
}

// ActivityDetailsModal Component
function ActivityDetailsModal({ activity, onClose, onUpdateStatus, onUpdateCompletion }) {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setIsUpdatingStatus(true);
    await onUpdateStatus(activity.id, newStatus);
    setIsUpdatingStatus(false);
  };

  const getCategoryIcon = (category) => {
    const iconMap = {
      'installation': '🛠️',
      'emergency': '🚨',
      'maintenance': '🔧',
      'survey': '📊',
      'repair': '🔩',
      'inspection': '👁️'
    };
    return iconMap[activity.category] || '📍';
  };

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
        transition={{ type: "spring", damping: 25 }}
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl border border-gray-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getCategoryIcon(activity.category)}</span>
              <div>
                <h2 className="text-2xl font-bold">{activity.title}</h2>
                <div className="flex items-center gap-2 mt-1">
                  <StatusBadge status={activity.status} />
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-red-500 rounded-lg transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Activity Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Activity Description</h3>
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">{activity.description}</p>
                </div>
              </div>

              {/* Field Specific Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activity.location && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <span>📍</span> Location
                    </h4>
                    <p className="text-gray-700">{activity.location}</p>
                  </div>
                )}
                {activity.client && (
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <span>🏢</span> Client
                    </h4>
                    <p className="text-gray-700">{activity.client}</p>
                  </div>
                )}
              </div>

              {/* Equipment Information */}
              {activity.equipment && activity.equipment.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Required Equipment</h3>
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex flex-wrap gap-2">
                      {activity.equipment.map((item, index) => (
                        <span key={index} className="bg-white px-3 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Status Update */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Update Status</h3>
                <div className="flex items-center gap-3">
                  <StatusDropdown 
                    currentStatus={activity.status} 
                    onStatusChange={handleStatusChange}
                  />
                  {isUpdatingStatus && (
                    <span className="text-sm text-gray-500">Updating...</span>
                  )}
                </div>
              </div>

              {/* Progress Update */}
              {activity.status === 'in_progress' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Update Progress</h3>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={activity.completionPercentage}
                      onChange={(e) => onUpdateCompletion(activity.id, parseInt(e.target.value))}
                      className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>0%</span>
                      <span className="font-medium">{activity.completionPercentage}%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Activity Metadata */}
            <div className="space-y-6">
              {/* Activity Information */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Activity Information</h3>
                <div className="space-y-3">
                  <InfoItem label="Category" value={activity.category} icon="📁" />
                  <InfoItem label="Priority" value={activity.priority} icon="🚨" />
                  <InfoItem label="Assigned Date" value={formatDate(activity.assignedDate)} icon="📅" />
                  <InfoItem label="Due Date" value={formatDate(activity.dueDate)} icon="⏰" />
                  <InfoItem label="Estimated Hours" value={`${activity.estimatedHours}h`} icon="⏱️" />
                  <InfoItem label="Activity Type" value={activity.type} icon="🔧" />
                </div>
              </div>

              {/* Assignment Information */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Assignment</h3>
                <div className="space-y-3">
                  <UserInfoItem 
                    label="Assigned By" 
                    name={activity.assignedBy} 
                    role="Technical Manager"
                  />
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
      <div className="flex items-center gap-2">
        <span>{icon}</span>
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
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-gray-600">{label}:</span>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{role}</span>
      </div>
      <div className="flex items-center gap-2">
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
      <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
        {initials}
      </div>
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

export default FSEActivities;