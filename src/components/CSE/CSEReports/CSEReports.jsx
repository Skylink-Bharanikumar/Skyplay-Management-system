import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Sample CSE data
const demoCSEs = [
  {
    id: "CSE001",
    name: "Rajesh Kumar",
    zone: "North Zone",
    district: "Delhi Central",
  },
  {
    id: "CSE002",
    name: "Priya Sharma",
    zone: "South Zone",
    district: "Bangalore South",
  },
  {
    id: "CSE003",
    name: "Amit Patel",
    zone: "East Zone",
    district: "Kolkata East",
  },
  {
    id: "CSE004",
    name: "Sneha Reddy",
    zone: "West Zone",
    district: "Mumbai West",
  },
  {
    id: "CSE005",
    name: "Vikram Singh",
    zone: "Central Zone",
    district: "Hyderabad Central",
  },
  {
    id: "CSE006",
    name: "Anjali Mehta",
    zone: "North Zone",
    district: "Delhi North",
  },
];

// Report categories and their field configurations
const reportCategories = {
  "Daily Task Report": {
    fields: [
      {
        name: "tasksCompleted",
        label: "Tasks Completed",
        type: "number",
        required: true,
      },
      {
        name: "pendingTasks",
        label: "Pending Tasks",
        type: "number",
        required: true,
      },
      { name: "issuesReported", label: "Issues Reported", type: "number" },
      { name: "notes", label: "Additional Notes", type: "textarea" },
    ],
  },
  "Customer Visit Branch Report": {
    fields: [
      {
        name: "branchName",
        label: "Branch Name",
        type: "text",
        required: true,
      },
      {
        name: "visitPurpose",
        label: "Visit Purpose",
        type: "text",
        required: true,
      },
      {
        name: "customerFeedback",
        label: "Customer Feedback",
        type: "textarea",
      },
      { name: "issuesResolved", label: "Issues Resolved", type: "number" },
      {
        name: "followUpRequired",
        label: "Follow-up Required",
        type: "checkbox",
      },
    ],
  },
  "Partner Visit Branch Report": {
    fields: [
      {
        name: "partnerName",
        label: "Partner Name",
        type: "text",
        required: true,
      },
      {
        name: "branchName",
        label: "Branch Name",
        type: "text",
        required: true,
      },
      {
        name: "discussionPoints",
        label: "Discussion Points",
        type: "textarea",
        required: true,
      },
      { name: "agreements", label: "Agreements Made", type: "textarea" },
      { name: "nextVisitDate", label: "Next Visit Date", type: "date" },
    ],
  },
  "Other Task Branch Report": {
    fields: [
      { name: "taskType", label: "Task Type", type: "text", required: true },
      {
        name: "branchName",
        label: "Branch Name",
        type: "text",
        required: true,
      },
      {
        name: "taskDescription",
        label: "Task Description",
        type: "textarea",
        required: true,
      },
      {
        name: "completionStatus",
        label: "Completion Status",
        type: "select",
        options: ["Completed", "In Progress", "Pending"],
      },
      { name: "challenges", label: "Challenges Faced", type: "textarea" },
    ],
  },
};

// Generate dummy report data
const generateReportData = (cseId, date) => {
  const reports = [];

  Object.keys(reportCategories).forEach((type, index) => {
    const reportDate = new Date(date);
    reportDate.setDate(reportDate.getDate() - Math.floor(Math.random() * 30));

    reports.push({
      id: `REP${cseId.slice(3)}${index + 1}`,
      cseId,
      cseName: `CSE ${cseId.slice(3)}`,
      reportType: type,
      title: `${type} - ${reportDate.toLocaleDateString()}`,
      description: `Detailed ${type.toLowerCase()} for branch activities`,
      date: reportDate.toISOString().split("T")[0],
      status: Math.random() > 0.2 ? "completed" : "pending",
      branch: `Branch ${Math.floor(Math.random() * 5) + 1}`,
      zone: `Zone ${Math.floor(Math.random() * 4) + 1}`,
      tasksCompleted: Math.floor(Math.random() * 15) + 5,
      totalTasks: Math.floor(Math.random() * 20) + 10,
      visitCount: Math.floor(Math.random() * 8) + 2,
      partnerInteractions: Math.floor(Math.random() * 6) + 1,
    });
  });

  return reports;
};

// Generate consolidated CSE review data
const generateCSEReviewData = (cseId) => {
  const currentDate = new Date();
  const lastMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() - 1,
    1
  );

  return {
    cseId,
    cseName: `CSE ${cseId.slice(3)}`,
    reviewPeriod: `${lastMonth.toLocaleDateString()} - ${currentDate.toLocaleDateString()}`,
    totalReports: Math.floor(Math.random() * 50) + 20,
    completedReports: Math.floor(Math.random() * 45) + 18,
    pendingReports: Math.floor(Math.random() * 10) + 2,
    avgCompletionTime: (Math.random() * 5 + 2).toFixed(1),
    customerVisits: Math.floor(Math.random() * 25) + 10,
    partnerVisits: Math.floor(Math.random() * 20) + 8,
    tasksCompleted: Math.floor(Math.random() * 100) + 50,
    performanceScore: (Math.random() * 20 + 80).toFixed(1),
    lastReviewDate: new Date(
      currentDate.setDate(
        currentDate.getDate() - Math.floor(Math.random() * 30)
      )
    )
      .toISOString()
      .split("T")[0],
  };
};

function CSEReports() {
  const [activeTab, setActiveTab] = useState("consolidated");
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setDate(new Date().getDate() - 30))
      .toISOString()
      .split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [selectedCSE, setSelectedCSE] = useState("all");
  const [selectedReportType, setSelectedReportType] = useState("all");
  const [reports, setReports] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [cseReviews, setCseReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedCSEs, setExpandedCSEs] = useState(new Set());
  const [showAddReport, setShowAddReport] = useState(false);
  const [newReport, setNewReport] = useState({
    reportType: "",
    cseId: "",
    date: new Date().toISOString().split("T")[0],
    // Dynamic fields will be added based on report type
  });

  // Report types
  const reportTypes = Object.keys(reportCategories);

  // Initialize data
  useEffect(() => {
    initializeData();
  }, []);

  // Filter reports by date range, CSE, and report type
  useEffect(() => {
    if (reports.length > 0) {
      const filtered = reports.filter((report) => {
        const reportDate = report.date;
        const dateInRange =
          reportDate >= dateRange.start && reportDate <= dateRange.end;
        const cseMatch = selectedCSE === "all" || report.cseId === selectedCSE;
        const typeMatch =
          selectedReportType === "all" ||
          report.reportType === selectedReportType;
        return dateInRange && cseMatch && typeMatch;
      });
      setFilteredReports(filtered);
    }
  }, [dateRange, selectedCSE, selectedReportType, reports]);

  const initializeData = () => {
    setLoading(true);

    // Generate reports for all CSEs
    const allReports = [];
    demoCSEs.forEach((cse) => {
      const cseReports = generateReportData(cse.id, new Date());
      allReports.push(...cseReports);
    });
    setReports(allReports);

    // Generate CSE review data
    const reviews = demoCSEs.map((cse) => generateCSEReviewData(cse.id));
    setCseReviews(reviews);

    setLoading(false);
  };

  const calculateSummary = (reports) => {
    const totalReports = reports.length;
    const completedReports = reports.filter(
      (report) => report.status === "completed"
    ).length;
    const pendingReports = reports.filter(
      (report) => report.status === "pending"
    ).length;

    const reportTypeStats = {};
    reportTypes.forEach((type) => {
      const typeReports = reports.filter(
        (report) => report.reportType === type
      );
      reportTypeStats[type] = {
        total: typeReports.length,
        completed: typeReports.filter((r) => r.status === "completed").length,
        pending: typeReports.filter((r) => r.status === "pending").length,
      };
    });

    // Calculate CSE-wise stats
    const cseStats = {};
    reports.forEach((report) => {
      if (!cseStats[report.cseId]) {
        cseStats[report.cseId] = {
          cseName: report.cseName,
          total: 0,
          completed: 0,
          pending: 0,
          totalTasks: 0,
          totalVisits: 0,
        };
      }

      cseStats[report.cseId].total++;
      cseStats[report.cseId].totalTasks += report.tasksCompleted || 0;
      cseStats[report.cseId].totalVisits += report.visitCount || 0;

      if (report.status === "completed") {
        cseStats[report.cseId].completed++;
      } else if (report.status === "pending") {
        cseStats[report.cseId].pending++;
      }
    });

    return {
      totalReports,
      completedReports,
      pendingReports,
      completionRate:
        totalReports > 0 ? (completedReports / totalReports) * 100 : 0,
      reportTypeStats,
      cseStats,
    };
  };

  const summary = calculateSummary(filteredReports);

  const toggleCSEExpansion = (cseId) => {
    const newExpanded = new Set(expandedCSEs);
    if (newExpanded.has(cseId)) {
      newExpanded.delete(cseId);
    } else {
      newExpanded.add(cseId);
    }
    setExpandedCSEs(newExpanded);
  };

  const getZoneWiseStats = () => {
    const zoneStats = {};

    demoCSEs.forEach((cse) => {
      if (!zoneStats[cse.zone]) {
        zoneStats[cse.zone] = {
          cseCount: 0,
          totalReports: 0,
          completedReports: 0,
          totalVisits: 0,
        };
      }

      zoneStats[cse.zone].cseCount++;

      // Calculate report stats for this zone
      const zoneReports = filteredReports.filter((r) => r.zone === cse.zone);
      zoneStats[cse.zone].totalReports = zoneReports.length;
      zoneStats[cse.zone].completedReports = zoneReports.filter(
        (r) => r.status === "completed"
      ).length;
      zoneStats[cse.zone].totalVisits = zoneReports.reduce(
        (sum, r) => sum + (r.visitCount || 0),
        0
      );
    });

    return zoneStats;
  };

  const handleAddReport = () => {
    setShowAddReport(true);
    setNewReport({
      reportType: "",
      cseId: demoCSEs[0]?.id || "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const handleReportTypeChange = (type) => {
    setNewReport({
      ...newReport,
      reportType: type,
      // Reset dynamic fields when type changes
      ...Object.fromEntries(
        (reportCategories[type]?.fields || []).map((field) => [field.name, ""])
      ),
    });
  };

  const handleInputChange = (field, value) => {
    setNewReport({
      ...newReport,
      [field]: value,
    });
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();

    // Generate a new report
    const reportId = `REP${Date.now()}`;
    const cse = demoCSEs.find((c) => c.id === newReport.cseId);

    const newReportData = {
      id: reportId,
      cseId: newReport.cseId,
      cseName: cse?.name || `CSE ${newReport.cseId.slice(3)}`,
      reportType: newReport.reportType,
      title: `${newReport.reportType} - ${new Date(
        newReport.date
      ).toLocaleDateString()}`,
      description: `New ${newReport.reportType.toLowerCase()} submitted`,
      date: newReport.date,
      status: "completed",
      branch:
        newReport.branchName || `Branch ${Math.floor(Math.random() * 5) + 1}`,
      zone: cse?.zone || `Zone ${Math.floor(Math.random() * 4) + 1}`,
      tasksCompleted: newReport.tasksCompleted || 0,
      totalTasks: newReport.totalTasks || 0,
      visitCount: newReport.visitCount || 0,
      partnerInteractions: newReport.partnerInteractions || 0,
      // Include all dynamic fields
      ...newReport,
    };

    // Add to reports list
    setReports((prev) => [newReportData, ...prev]);
    setShowAddReport(false);

    // Reset form
    setNewReport({
      reportType: "",
      cseId: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const zoneStats = getZoneWiseStats();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
    >
      <div className="max-w-10xl mx-auto mt-4">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 text-center sm:text-left"
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            CSE{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 relative">
              Reports
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-2">
            Comprehensive view of CSE reports and performance metrics
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap border-b border-gray-200 bg-gray-50 rounded-t-2xl mb-8"
        >
          {[
            "consolidated",
            "dailyTasks",
            "customerVisits",
            "partnerVisits",
            "otherTasks",
            "allReports",
          ].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-3 sm:py-4 font-semibold text-sm sm:text-base transition-all duration-300 relative ${
                activeTab === tab
                  ? "text-red-600 bg-white rounded-t-lg"
                  : "text-gray-600 hover:text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-700 rounded-t-full"
                />
              )}
              {tab === "consolidated" && "📊 Consolidated Reviews"}
              {tab === "dailyTasks" && "✅ Daily Tasks"}
              {tab === "customerVisits" && "🏢 Customer Visits"}
              {tab === "partnerVisits" && "🤝 Partner Visits"}
              {tab === "otherTasks" && "📋 Other Tasks"}
              {tab === "allReports" && "📑 All Reports"}
            </motion.button>
          ))}
        </motion.div>

        {/* Filters and Add Report Button */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white p-4 sm:p-6 rounded-lg shadow-lg mb-6 grid grid-cols-1 lg:grid-cols-5 gap-4 w-full max-w-full mx-auto"
        >
          <div className="flex flex-col">
            <span className="text-gray-700 font-medium mb-2">Date Range:</span>
            <div className="flex flex-col sm:flex-row gap-2">
              <motion.input
                type="date"
                value={dateRange.start}
                onChange={(e) =>
                  setDateRange({ ...dateRange, start: e.target.value })
                }
                whileFocus={{ scale: 1.02 }}
                className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
              />
              <span className="mx-2 text-gray-600 self-center">to</span>
              <motion.input
                type="date"
                value={dateRange.end}
                onChange={(e) =>
                  setDateRange({ ...dateRange, end: e.target.value })
                }
                whileFocus={{ scale: 1.02 }}
                className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-gray-700 font-medium mb-2 ml-10">
              Filter by CSE:
            </span>
            <motion.select
              value={selectedCSE}
              onChange={(e) => setSelectedCSE(e.target.value)}
              whileFocus={{ scale: 1.02 }}
              className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full ml-8"
            >
              <option value="all">All CSEs</option>
              {demoCSEs.map((cse) => (
                <option key={cse.id} value={cse.id}>
                  {cse.name} - {cse.zone}
                </option>
              ))}
            </motion.select>
          </div>

          <div className="flex flex-col">
            <span className="text-gray-700 font-medium mb-2 ml-8">
              Report Type:
            </span>
            <motion.select
              value={selectedReportType}
              onChange={(e) => setSelectedReportType(e.target.value)}
              whileFocus={{ scale: 1.02 }}
              className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full ml-5"
            >
              <option value="all">All Report Types</option>
              {reportTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </motion.select>
          </div>

          <div className="flex items-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={initializeData}
              className="bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg w-full ml-5"
            >
              Apply Filters
            </motion.button>
          </div>

          <div className="flex items-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddReport}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg w-full flex items-center justify-center gap-2"
            >
              <span>+</span>
              <span>Add Report</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Add Report Modal */}
        <AnimatePresence>
          {showAddReport && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Add New Report
                    </h2>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShowAddReport(false)}
                      className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                      ×
                    </motion.button>
                  </div>

                  <form onSubmit={handleSubmitReport} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex flex-col">
                        <label className="text-gray-700 font-medium mb-2">
                          Report Type *
                        </label>
                        <motion.select
                          value={newReport.reportType}
                          onChange={(e) =>
                            handleReportTypeChange(e.target.value)
                          }
                          whileFocus={{ scale: 1.02 }}
                          className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
                          required
                        >
                          <option value="">Select Report Type</option>
                          {reportTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </motion.select>
                      </div>

                      <div className="flex flex-col">
                        <label className="text-gray-700 font-medium mb-2">
                          CSE *
                        </label>
                        <motion.select
                          value={newReport.cseId}
                          onChange={(e) =>
                            handleInputChange("cseId", e.target.value)
                          }
                          whileFocus={{ scale: 1.02 }}
                          className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
                          required
                        >
                          <option value="">Select CSE</option>
                          {demoCSEs.map((cse) => (
                            <option key={cse.id} value={cse.id}>
                              {cse.name} - {cse.zone}
                            </option>
                          ))}
                        </motion.select>
                      </div>
                    </div>

                    <div className="flex flex-col">
                      <label className="text-gray-700 font-medium mb-2">
                        Report Date *
                      </label>
                      <motion.input
                        type="date"
                        value={newReport.date}
                        onChange={(e) =>
                          handleInputChange("date", e.target.value)
                        }
                        whileFocus={{ scale: 1.02 }}
                        className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
                        required
                      />
                    </div>

                    {/* Dynamic Fields based on Report Type */}
                    {newReport.reportType &&
                      reportCategories[newReport.reportType] && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-4 border-t pt-4"
                        >
                          <h3 className="text-lg font-semibold text-gray-800">
                            {newReport.reportType} Details
                          </h3>

                          {reportCategories[newReport.reportType].fields.map(
                            (field) => (
                              <div key={field.name} className="flex flex-col">
                                <label className="text-gray-700 font-medium mb-2">
                                  {field.label} {field.required && "*"}
                                </label>

                                {field.type === "textarea" ? (
                                  <motion.textarea
                                    value={newReport[field.name] || ""}
                                    onChange={(e) =>
                                      handleInputChange(
                                        field.name,
                                        e.target.value
                                      )
                                    }
                                    whileFocus={{ scale: 1.02 }}
                                    className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full resize-vertical min-h-[100px]"
                                    required={field.required}
                                    placeholder={`Enter ${field.label.toLowerCase()}...`}
                                  />
                                ) : field.type === "select" ? (
                                  <motion.select
                                    value={newReport[field.name] || ""}
                                    onChange={(e) =>
                                      handleInputChange(
                                        field.name,
                                        e.target.value
                                      )
                                    }
                                    whileFocus={{ scale: 1.02 }}
                                    className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
                                    required={field.required}
                                  >
                                    <option value="">
                                      Select {field.label}
                                    </option>
                                    {field.options?.map((option) => (
                                      <option key={option} value={option}>
                                        {option}
                                      </option>
                                    ))}
                                  </motion.select>
                                ) : field.type === "checkbox" ? (
                                  <label className="flex items-center space-x-3">
                                    <motion.input
                                      type="checkbox"
                                      checked={newReport[field.name] || false}
                                      onChange={(e) =>
                                        handleInputChange(
                                          field.name,
                                          e.target.checked
                                        )
                                      }
                                      whileFocus={{ scale: 1.1 }}
                                      className="w-5 h-5 text-red-600 rounded focus:ring-red-500"
                                    />
                                    <span className="text-gray-700">
                                      {field.label}
                                    </span>
                                  </label>
                                ) : (
                                  <motion.input
                                    type={field.type}
                                    value={newReport[field.name] || ""}
                                    onChange={(e) =>
                                      handleInputChange(
                                        field.name,
                                        e.target.value
                                      )
                                    }
                                    whileFocus={{ scale: 1.02 }}
                                    className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
                                    required={field.required}
                                    placeholder={`Enter ${field.label.toLowerCase()}...`}
                                  />
                                )}
                              </div>
                            )
                          )}
                        </motion.div>
                      )}

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowAddReport(false)}
                        className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                      >
                        Submit Report
                      </motion.button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Consolidated Reviews Content */}
        <AnimatePresence mode="wait">
          {activeTab === "consolidated" && (
            <ConsolidatedView
              cseReviews={cseReviews}
              loading={loading}
              onRefresh={initializeData}
            />
          )}

          {/* Individual Report Type Views */}
          {[
            "dailyTasks",
            "customerVisits",
            "partnerVisits",
            "otherTasks",
            "allReports",
          ].includes(activeTab) && (
            <ReportListView
              activeTab={activeTab}
              filteredReports={filteredReports}
              loading={loading}
              summary={summary}
              zoneStats={zoneStats}
              onRefresh={initializeData}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Consolidated View Component
function ConsolidatedView({ cseReviews, loading, onRefresh }) {
  return (
    <motion.div
      key="consolidated"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          CSE Consolidated Review Reports
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm mt-2 sm:mt-0"
        >
          🔄 Refresh Data
        </motion.button>
      </div>

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-4 text-gray-600"
        >
          Loading consolidated review data...
        </motion.div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            label: "Total CSEs",
            value: cseReviews.length,
            bg: "red",
            symbol: "👥",
          },
          {
            label: "Avg Performance",
            value:
              cseReviews.reduce(
                (sum, review) => sum + parseFloat(review.performanceScore),
                0
              ) / cseReviews.length,
            bg: "green",
            symbol: "📈",
          },
          {
            label: "Total Reports",
            value: cseReviews.reduce(
              (sum, review) => sum + review.totalReports,
              0
            ),
            bg: "purple",
            symbol: "📝",
          },
          {
            label: "Completion Rate",
            value:
              (cseReviews.reduce(
                (sum, review) => sum + review.completedReports,
                0
              ) /
                cseReviews.reduce(
                  (sum, review) => sum + review.totalReports,
                  1
                )) *
              100,
            bg: "orange",
            symbol: "%",
          },
        ].map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ scale: 1.03, y: -5 }}
            className={`bg-${card.bg}-50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-md hover:shadow-lg transition-all duration-300`}
          >
            <div>
              <h3 className={`text-${card.bg}-800 font-medium text-sm`}>
                {card.label}
              </h3>
              <p
                className={`text-2xl sm:text-3xl font-bold text-${card.bg}-800 mt-1`}
              >
                {card.symbol === "%" ? "" : card.symbol}
                {card.symbol === "%"
                  ? card.value.toFixed(1) + "%"
                  : card.value.toLocaleString()}
              </p>
            </div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className={`w-12 h-12 bg-${card.bg}-100 rounded-lg mt-2 sm:mt-0 flex items-center justify-center`}
            >
              <span className={`text-${card.bg}-600 text-xl`}>
                {card.symbol}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* CSE Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {cseReviews.map((review) => (
          <motion.div
            key={review.cseId}
            whileHover={{ scale: 1.02, y: -5 }}
            className="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-gray-800 text-lg">
                  {review.cseName}
                </h3>
                <p className="text-sm text-gray-600">{review.reviewPeriod}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  parseFloat(review.performanceScore) >= 90
                    ? "bg-green-100 text-green-800"
                    : parseFloat(review.performanceScore) >= 80
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {review.performanceScore}%
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {review.completedReports}/{review.totalReports}
                </div>
                <div className="text-xs text-gray-600">Reports Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {review.customerVisits + review.partnerVisits}
                </div>
                <div className="text-xs text-gray-600">Total Visits</div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Tasks Completed:</span>
                <span className="font-medium">{review.tasksCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg Completion Time:</span>
                <span className="font-medium">
                  {review.avgCompletionTime} days
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Review:</span>
                <span className="font-medium">
                  {new Date(review.lastReviewDate).toLocaleDateString()}
                </span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium text-sm"
            >
              View Detailed Report
            </motion.button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// Report List View Component
function ReportListView({
  activeTab,
  filteredReports,
  loading,
  summary,
  zoneStats,
  onRefresh,
}) {
  return (
    <motion.div
      key={activeTab}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-6"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
          {activeTab === "dailyTasks" && "✅ Daily Task Reports"}
          {activeTab === "customerVisits" && "🏢 Customer Visit Branch Reports"}
          {activeTab === "partnerVisits" && "🤝 Partner Visit Branch Reports"}
          {activeTab === "otherTasks" && "📋 Other Task Branch Reports"}
          {activeTab === "allReports" && "📑 All CSE Reports"}
        </h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm mt-2 sm:mt-0"
        >
          🔄 Refresh Data
        </motion.button>
      </div>

      {loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-4 text-gray-600"
        >
          Loading reports data...
        </motion.div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            label: "Total Reports",
            value: summary.totalReports,
            bg: "red",
            symbol: "📝",
          },
          {
            label: "Completed",
            value: summary.completedReports,
            bg: "green",
            symbol: "✅",
          },
          {
            label: "Completion Rate",
            value: summary.completionRate,
            bg: "purple",
            symbol: "%",
          },
          {
            label: "Pending",
            value: summary.pendingReports,
            bg: "orange",
            symbol: "⏳",
          },
        ].map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ scale: 1.03, y: -5 }}
            className={`bg-${card.bg}-50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-md hover:shadow-lg transition-all duration-300`}
          >
            <div>
              <h3 className={`text-${card.bg}-800 font-medium text-sm`}>
                {card.label}
              </h3>
              <p
                className={`text-2xl sm:text-3xl font-bold text-${card.bg}-800 mt-1`}
              >
                {card.symbol === "%" ? "" : card.symbol}
                {card.symbol === "%"
                  ? card.value.toFixed(1) + "%"
                  : card.value.toLocaleString()}
              </p>
            </div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
              className={`w-12 h-12 bg-${card.bg}-100 rounded-lg mt-2 sm:mt-0 flex items-center justify-center`}
            >
              <span className={`text-${card.bg}-600 text-xl`}>
                {card.symbol}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Zone-wise Performance */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Zone-wise Report Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(zoneStats).map(([zone, stats]) => (
            <motion.div
              key={zone}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <h4 className="font-semibold text-gray-800">{zone}</h4>
              <div className="mt-2 space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>CSEs:</span>
                  <span className="font-medium">{stats.cseCount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Reports:</span>
                  <span className="font-medium">{stats.totalReports}</span>
                </div>
                <div className="flex justify-between">
                  <span>Completed:</span>
                  <span className="font-medium">{stats.completedReports}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Visits:</span>
                  <span className="font-medium">{stats.totalVisits}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reports Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Report ID",
                "CSE",
                "Report Type",
                "Title",
                "Branch",
                "Zone",
                "Date",
                "Status",
                "Tasks Completed",
                "Visits",
              ].map((header) => (
                <th
                  key={header}
                  className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredReports
              .filter(
                (report) =>
                  activeTab === "allReports" ||
                  (activeTab === "dailyTasks" &&
                    report.reportType === "Daily Task Report") ||
                  (activeTab === "customerVisits" &&
                    report.reportType === "Customer Visit Branch Report") ||
                  (activeTab === "partnerVisits" &&
                    report.reportType === "Partner Visit Branch Report") ||
                  (activeTab === "otherTasks" &&
                    report.reportType === "Other Task Branch Report")
              )
              .map((report) => (
                <motion.tr
                  key={report.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-900 font-medium">
                    #{report.id}
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="text-gray-900 font-medium">
                        {report.cseName}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {report.cseId}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-medium">
                      {report.reportType}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                    <div className="flex flex-col">
                      <div className="text-gray-900 font-medium">
                        {report.title}
                      </div>
                      <div className="text-gray-500 text-xs max-w-xs truncate">
                        {report.description}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600">
                    {report.branch}
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600">
                    {report.zone}
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                    {new Date(report.date).toLocaleDateString()}
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        report.status === "completed"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {report.status?.toUpperCase() || "PENDING"}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap font-semibold">
                    {report.tasksCompleted || 0}
                  </td>
                  <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600">
                    {report.visitCount || 0}
                  </td>
                </motion.tr>
              ))}
          </tbody>
        </table>
      </div>

      {!loading &&
        filteredReports.filter(
          (report) =>
            activeTab === "allReports" ||
            (activeTab === "dailyTasks" &&
              report.reportType === "Daily Task Report") ||
            (activeTab === "customerVisits" &&
              report.reportType === "Customer Visit Branch Report") ||
            (activeTab === "partnerVisits" &&
              report.reportType === "Partner Visit Branch Report") ||
            (activeTab === "otherTasks" &&
              report.reportType === "Other Task Branch Report")
        ).length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8 text-gray-500 text-base"
          >
            No reports found for the selected criteria
          </motion.div>
        )}
    </motion.div>
  );
}

export default CSEReports;
