import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Dummy data for ASM list
const asmList = [
  {
    id: 1,
    name: "Rajesh Kumar",
    zone: "North",
    email: "rajesh.kumar@company.com",
  },
  {
    id: 2,
    name: "Priya Sharma",
    zone: "North",
    email: "priya.sharma@company.com",
  },
  { id: 3, name: "Amit Patel", zone: "South", email: "amit.patel@company.com" },
  {
    id: 4,
    name: "Sneha Reddy",
    zone: "South",
    email: "sneha.reddy@company.com",
  },
  {
    id: 5,
    name: "Vikram Singh",
    zone: "North",
    email: "vikram.singh@company.com",
  },
];

// Dummy admin assigned activities
const adminAssignedActivities = [
  {
    id: 1,
    title: "Q4 Sales Target Review",
    description: "Review and analyze Q4 sales performance across all zones. Prepare detailed reports and recommendations for improvement.",
    assignedBy: "Admin",
    assignedDate: "2024-01-15",
    deadline: "2024-01-30",
    status: "pending",
    priority: "high",
    attachments: ["sales_report.pdf", "performance_data.xlsx"]
  },
  {
    id: 2,
    title: "Team Training Session",
    description: "Conduct training session for new sales strategies and customer engagement techniques.",
    assignedBy: "Admin",
    assignedDate: "2024-01-10",
    deadline: "2024-01-25",
    status: "in-progress",
    priority: "medium",
    attachments: ["training_material.pdf"]
  },
  {
    id: 3,
    title: "Market Expansion Plan",
    description: "Prepare comprehensive market expansion strategy for next quarter including competitor analysis.",
    assignedBy: "Admin",
    assignedDate: "2024-01-05",
    deadline: "2024-02-15",
    status: "pending",
    priority: "high",
    attachments: ["market_analysis.pdf", "expansion_plan.docx"]
  },
];

// Travel data structure
const travelData = {
  North: {
    states: [
      "Uttar Pradesh",
      "Himachal Pradesh",
      "Uttarakhand",
      "Punjab",
      "Haryana",
    ],
    districts: {
      "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Varanasi"],
      "Himachal Pradesh": ["Shimla", "Kullu", "Mandi", "Kangra"],
      Uttarakhand: ["Dehradun", "Haridwar", "Nainital", "Udham Singh Nagar"],
      Punjab: ["Amritsar", "Ludhiana", "Jalandhar", "Patiala"],
      Haryana: ["Faridabad", "Gurgaon", "Panipat", "Ambala"],
    },
    taluks: {
      Lucknow: ["Lucknow East", "Lucknow West", "Lucknow Central"],
      Kanpur: ["Kanpur North", "Kanpur South", "Kanpur Central"],
      Agra: ["Agra East", "Agra West", "Agra Rural"],
      Varanasi: ["Varanasi North", "Varanasi South", "Varanasi Central"],
      Shimla: ["Shimla Urban", "Shimla Rural", "Rohru"],
      Kullu: ["Kullu", "Manali", "Banjar"],
      Mandi: ["Mandi", "Sundarnagar", "Jogindernagar"],
      Kangra: ["Kangra", "Dharamshala", "Palampur"],
      Dehradun: ["Dehradun", "Rishikesh", "Vikasnagar"],
      Haridwar: ["Haridwar", "Roorkee", "Laksar"],
      Nainital: ["Nainital", "Haldwani", "Ramnagar"],
      "Udham Singh Nagar": ["Rudrapur", "Kashipur", "Kichha"],
      Amritsar: ["Amritsar East", "Amritsar West", "Ajnala"],
      Ludhiana: ["Ludhiana East", "Ludhiana West", "Khanna"],
      Jalandhar: ["Jalandhar East", "Jalandhar West", "Nakodar"],
      Patiala: ["Patiala", "Nabha", "Samana"],
      Faridabad: ["Faridabad", "Ballabgarh", "Badkhal"],
      Gurgaon: ["Gurgaon", "Pataudi", "Sohna"],
      Panipat: ["Panipat", "Samalkha", "Israna"],
      Ambala: ["Ambala", "Barara", "Naraingarh"],
    },
  },
  South: {
    states: [
      "Tamil Nadu",
      "Kerala",
      "Karnataka",
      "Andhra Pradesh",
      "Telangana",
    ],
    districts: {
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
      Kerala: ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
      Karnataka: ["Bangalore", "Mysore", "Hubli", "Mangalore"],
      "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore"],
      Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Khammam"],
    },
    taluks: {
      Chennai: ["Chennai North", "Chennai South", "Chennai Central"],
      Coimbatore: ["Coimbatore North", "Coimbatore South", "Coimbatore Rural"],
      Madurai: ["Madurai North", "Madurai South", "Madurai Central"],
      Tiruchirappalli: [
        "Tiruchirappalli East",
        "Tiruchirappalli West",
        "Srirangam",
      ],
      Thiruvananthapuram: [
        "Thiruvananthapuram",
        "Neyyattinkara",
        "Chirayinkeezhu",
      ],
      Kochi: ["Kochi", "Kanayannur", "Aluva"],
      Kozhikode: ["Kozhikode", "Vatakara", "Koyilandy"],
      Thrissur: ["Thrissur", "Kodungallur", "Chavakkad"],
      Bangalore: ["Bangalore North", "Bangalore South", "Bangalore East"],
      Mysore: ["Mysore", "Nanjangud", "Hunsur"],
      Hubli: ["Hubli", "Dharwad", "Kalghatgi"],
      Mangalore: ["Mangalore", "Udupi", "Karkala"],
      Visakhapatnam: ["Visakhapatnam", "Anakapalle", "Narsipatnam"],
      Vijayawada: ["Vijayawada", "Nandigama", "Gannavaram"],
      Guntur: ["Guntur", "Tenali", "Mangalagiri"],
      Nellore: ["Nellore", "Kavali", "Gudur"],
      Hyderabad: ["Hyderabad East", "Hyderabad West", "Hyderabad Central"],
      Warangal: ["Warangal", "Jangaon", "Mahbubabad"],
      Nizamabad: ["Nizamabad", "Kamareddy", "Bodhan"],
      Khammam: ["Khammam", "Kothagudem", "Palwancha"],
    },
  },
};

// Activity Details Popup Component
function ActivityDetailsPopup({ activity, onClose }) {
  if (!activity) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700 border-green-200";
      case "in-progress": return "bg-red-100 text-red-700 border-red-200";
      case "pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">{activity.title}</h2>
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(activity.status)}`}>
                  {activity.status}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(activity.priority)}`}>
                  {activity.priority} priority
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Description</h3>
            <p className="text-slate-600 leading-relaxed">{activity.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-lg p-4">
              <h4 className="font-medium text-slate-700 mb-2">Assignment Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Assigned By:</span>
                  <span className="font-medium text-slate-800">{activity.assignedBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Assigned Date:</span>
                  <span className="font-medium text-slate-800">{activity.assignedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Deadline:</span>
                  <span className="font-medium text-slate-800">{activity.deadline}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-lg p-4">
              <h4 className="font-medium text-slate-700 mb-2">Progress</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600">Completion</span>
                    <span className="font-medium text-slate-800">
                      {activity.status === 'completed' ? '100%' : 
                       activity.status === 'in-progress' ? '50%' : '0%'}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        activity.status === 'completed' ? 'bg-green-500' :
                        activity.status === 'in-progress' ? 'bg-red-500' : 'bg-yellow-500'
                      }`}
                      style={{
                        width: activity.status === 'completed' ? '100%' : 
                               activity.status === 'in-progress' ? '50%' : '0%'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {activity.attachments && activity.attachments.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-3">Attachments</h3>
              <div className="space-y-2">
                {activity.attachments.map((file, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-slate-700">{file}</span>
                    <button className="ml-auto text-red-600 hover:text-red-700 text-sm font-medium">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-slate-200 p-6 bg-slate-50">
          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors font-medium"
            >
              Close
            </button>
            <button className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium">
              Mark as Complete
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ZonalActivity({ activities, setActivities }) {
  const [activeTab, setActiveTab] = useState("daily");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 sm:p-8 mt-5"
    >
      <div className="max-w-10xl mx-auto">
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Zonal Manager{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
              Activity
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-500"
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
            Manage team activities, track performance, and assign tasks
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        >
          <div className="flex flex-wrap border-b border-slate-200 bg-slate-50/80 backdrop-blur-sm">
            {["daily", "assign", "travel", "admin"].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ backgroundColor: "rgba(248, 250, 252, 0.9)" }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 min-w-[50%] sm:min-w-0 px-4 sm:px-6 py-4 font-semibold text-sm sm:text-base transition-all duration-200 relative group ${
                  activeTab === tab
                    ? "text-red-600 bg-white"
                    : "text-slate-600 hover:text-slate-800"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-red-500"
                  />
                )}
                <span className="flex items-center justify-center gap-2">
                  {tab === "daily" && <>📊 Performance</>}
                  {tab === "assign" && <>🎯 Assign Activity</>}
                  {tab === "travel" && <>✈️ Travel</>}
                  {tab === "admin" && <>👨‍💼 Admin Tasks</>}
                </span>
                <motion.div
                  className={`absolute inset-0 rounded-lg transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-red-50/50"
                      : "group-hover:bg-slate-100/50"
                  }`}
                  initial={false}
                />
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {activeTab === "daily" && (
                <motion.div
                  key="daily"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <DailyPerformance
                    activities={activities}
                    setActivities={setActivities}
                  />
                </motion.div>
              )}
              {activeTab === "assign" && (
                <motion.div
                  key="assign"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <AssignActivity />
                </motion.div>
              )}
              {activeTab === "travel" && (
                <motion.div
                  key="travel"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <TravelPlans />
                </motion.div>
              )}
              {activeTab === "admin" && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <AdminActivities />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DailyPerformance({ activities = {}, setActivities }) {
  const defaultMetrics = [
    {
      id: 1,
      name: "Team Performance",
      count: 0,
      target: 100,
      icon: "📊",
      color: "red",
    },
    {
      id: 2,
      name: "Zone Sales",
      count: 0,
      target: 500000,
      icon: "💰",
      color: "green",
    },
    {
      id: 3,
      name: "Team Meetings",
      count: 0,
      target: 10,
      icon: "👥",
      color: "red",
    },
    {
      id: 4,
      name: "Reports Reviewed",
      count: 0,
      target: 15,
      icon: "📋",
      color: "orange",
    },
  ];

  const [metrics, setMetrics] = useState(
    activities.dailyMetrics && activities.dailyMetrics.length > 0
      ? activities.dailyMetrics
      : defaultMetrics
  );

  const [date, setDate] = useState(
    activities.date || new Date().toISOString().split("T")[0]
  );

  const updateMetric = (id, value) => {
    const updatedMetrics = metrics.map((m) =>
      m.id === id ? { ...m, count: Number(value) } : m
    );
    setMetrics(updatedMetrics);
    setActivities({ ...activities, dailyMetrics: updatedMetrics, date });
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setActivities({
      ...activities,
      date: e.target.value,
      dailyMetrics: metrics,
    });
  };

  const getProgressPercentage = (count, target) => {
    return Math.min(Math.round((count / target) * 100), 100);
  };

  const getColorClasses = (color, isBackground = false) => {
    const colors = {
      red: isBackground ? "bg-red-500" : "text-red-600 border-red-100",
      green: isBackground ? "bg-green-500" : "text-green-600 border-green-100",
      purple: isBackground ? "bg-red-500" : "text-red-600 border-red-100",
      orange: isBackground
        ? "bg-orange-500"
        : "text-orange-600 border-orange-100",
    };
    return colors[color] || colors.red;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <motion.h2
          initial={{ x: -10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-2xl sm:text-3xl font-semibold text-slate-800"
        >
          Daily Performance Dashboard
        </motion.h2>
        <motion.div
          initial={{ x: 10, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          <input
            type="date"
            value={date}
            onChange={handleDateChange}
            className="bg-white border border-slate-300 rounded-xl shadow-sm px-4 py-3 text-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent font-medium cursor-pointer"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const percentage = getProgressPercentage(metric.count, metric.target);
          return (
            <motion.div
              key={metric.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6 group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{metric.icon}</span>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`w-12 h-12 rounded-xl ${getColorClasses(
                    metric.color,
                    true
                  )} flex items-center justify-center text-white font-bold text-base shadow-md`}
                >
                  {metric.count}
                </motion.div>
              </div>

              <h3 className="font-semibold text-slate-800 text-lg mb-4">
                {metric.name}
              </h3>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Progress</span>
                  <span className="font-semibold">{percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.7, delay: index * 0.1 }}
                    className={`h-full ${getColorClasses(
                      metric.color,
                      true
                    )} rounded-full shadow-sm`}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-2 font-medium">
                  Target: {metric.target.toLocaleString()}
                </div>
              </div>

              <motion.input
                type="number"
                min="0"
                value={metric.count}
                onChange={(e) => updateMetric(metric.id, e.target.value)}
                whileFocus={{ scale: 1.02 }}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 text-center font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200 bg-slate-50"
                placeholder="0"
              />
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white shadow-xl"
      >
        <h3 className="text-xl font-bold mb-6">Zone Performance Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="text-center p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <div className="text-2xl font-bold mb-1">
                {metric.count.toLocaleString()}
              </div>
              <div className="text-red-100 text-sm font-medium">{metric.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function AssignActivity() {
  const [assignForm, setAssignForm] = useState({
    assignedTo: "",
    activityTitle: "",
    activityDescription: "",
    deadline: "",
    currentDateRange: "",
    priority: "medium",
  });
  const [assignedActivities, setAssignedActivities] = useState([]);
  const [selectedASM, setSelectedASM] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAssignForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleASMSelect = (asm) => {
    setSelectedASM(asm);
    setAssignForm((prev) => ({
      ...prev,
      assignedTo: asm.id.toString(),
    }));
  };

  const submitAssignment = async () => {
    if (!assignForm.assignedTo || !assignForm.deadline || !assignForm.activityTitle.trim()) {
      alert("Please fill all required fields");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title: assignForm.activityTitle,
      description: assignForm.activityDescription,
      assignedTo: assignForm.assignedTo,
      assignedToName: selectedASM.name,
      deadline: assignForm.deadline,
      currentDateRange: assignForm.currentDateRange,
      priority: assignForm.priority,
      assignedDate: new Date().toISOString().split("T")[0],
      status: "assigned",
    };

    try {
      await saveAssignmentToAPI(newAssignment);
      setAssignedActivities((prev) => [newAssignment, ...prev]);
      setAssignForm({
        assignedTo: "",
        activityTitle: "",
        activityDescription: "",
        deadline: "",
        currentDateRange: "",
        priority: "medium",
      });
      setSelectedASM(null);
    } catch (error) {
      console.error("Error saving assignment:", error);
      alert("Failed to save assignment");
    }
  };

  const saveAssignmentToAPI = async (assignment) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log("Assignment saved:", assignment);
        resolve(assignment);
      }, 1000);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">
          Assign Activity to ASM
        </h2>
        <p className="text-slate-600 text-base">
          Create and assign activities to Area Sales Managers
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8"
      >
        {/* ASM Selection Section */}
        <div className="mb-8">
          <label className="block text-lg font-semibold text-slate-800 mb-4">
            Select Area Sales Manager *
          </label>
          <div className="relative">
            <select
              name="assignedTo"
              value={assignForm.assignedTo}
              onChange={(e) => {
                const asm = asmList.find(a => a.id.toString() === e.target.value);
                handleASMSelect(asm);
              }}
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-4 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white"
            >
              <option value="">Choose ASM from list...</option>
              {asmList.map((asm) => (
                <option key={asm.id} value={asm.id}>
                  {asm.name} - {asm.zone} Zone
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {selectedASM && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-slate-800">{selectedASM.name}</h4>
                  <p className="text-sm text-slate-600">{selectedASM.zone} Zone • {selectedASM.email}</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedASM(null);
                    setAssignForm(prev => ({ ...prev, assignedTo: "" }));
                  }}
                  className="text-red-500 hover:text-red-600 p-1 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Activity Details Section */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Activity Title *
              </label>
              <input
                type="text"
                name="activityTitle"
                value={assignForm.activityTitle}
                onChange={handleInputChange}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 transition-all duration-200"
                placeholder="Enter activity title..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Priority Level
              </label>
              <div className="relative">
                <select
                  name="priority"
                  value={assignForm.priority}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Activity Description
            </label>
            <textarea
              name="activityDescription"
              value={assignForm.activityDescription}
              onChange={handleInputChange}
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 transition-all duration-200 resize-none"
              rows="4"
              placeholder="Describe the activity in detail..."
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Current Date Range
              </label>
              <input
                type="text"
                name="currentDateRange"
                value={assignForm.currentDateRange}
                onChange={handleInputChange}
                className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 transition-all duration-200"
                placeholder="e.g., Jan 15-20, 2024"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Activity Deadline *
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="deadline"
                  value={assignForm.deadline}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium cursor-pointer"
                  required
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={submitAssignment}
            disabled={!assignForm.assignedTo || !assignForm.deadline || !assignForm.activityTitle.trim()}
            className="w-full bg-red-500 hover:bg-red-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none"
          >
            Assign Activity
          </motion.button>
        </div>
      </motion.div>

      {assignedActivities.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-semibold text-slate-800 mb-6">
            Recently Assigned Activities
          </h3>
          <div className="grid gap-4">
            {assignedActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span
                        className={`rounded-full px-3 py-1 text-sm font-semibold border ${
                          activity.priority === "high"
                            ? "bg-red-100 text-red-700 border-red-200"
                            : activity.priority === "medium"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                            : "bg-green-100 text-green-700 border-green-200"
                        }`}
                      >
                        {activity.priority} priority
                      </span>
                      <span className="bg-red-100 text-red-700 border border-red-200 rounded-full px-3 py-1 text-sm font-semibold">
                        Assigned to: {activity.assignedToName}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-800 text-lg mb-2">
                      {activity.title}
                    </h4>
                    <p className="text-slate-600 text-base mb-3">
                      {activity.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-500 font-medium">
                      <span>Deadline: {activity.deadline}</span>
                      <span>Assigned: {activity.assignedDate}</span>
                      {activity.currentDateRange && (
                        <span>Date Range: {activity.currentDateRange}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold border ${
                        activity.status === "completed"
                          ? "bg-green-100 text-green-700 border-green-200"
                          : activity.status === "in-progress"
                          ? "bg-red-100 text-red-700 border-red-200"
                          : "bg-yellow-100 text-yellow-700 border-yellow-200"
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function TravelPlans() {
  const [travelPlan, setTravelPlan] = useState({
    zone: "",
    state: "",
    district: "",
    taluk: "",
    purpose: "",
  });
  const [plans, setPlans] = useState([]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "zone") {
      setTravelPlan({
        zone: value,
        state: "",
        district: "",
        taluk: "",
        purpose: travelPlan.purpose,
      });
    } else if (name === "state") {
      setTravelPlan({ ...travelPlan, state: value, district: "", taluk: "" });
    } else if (name === "district") {
      setTravelPlan({ ...travelPlan, district: value, taluk: "" });
    } else {
      setTravelPlan({ ...travelPlan, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      travelPlan.zone &&
      travelPlan.state &&
      travelPlan.district &&
      travelPlan.taluk &&
      travelPlan.purpose
    ) {
      setPlans([
        ...plans,
        {
          ...travelPlan,
          id: Date.now(),
          createdAt: new Date().toLocaleDateString(),
        },
      ]);
      setTravelPlan({
        zone: "",
        state: "",
        district: "",
        taluk: "",
        purpose: "",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">
          Travel Planning
        </h2>
        <p className="text-slate-600 text-base">
          Plan your business trips with detailed location mapping
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Zone
              </label>
              <div className="relative">
                <select
                  name="zone"
                  value={travelPlan.zone}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white"
                  required
                >
                  <option value="">Select Zone</option>
                  <option value="North">North Zone</option>
                  <option value="South">South Zone</option>
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                State
              </label>
              <div className="relative">
                <select
                  name="state"
                  value={travelPlan.state}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white disabled:bg-slate-50 disabled:cursor-not-allowed"
                  required
                  disabled={!travelPlan.zone}
                >
                  <option value="">Select State</option>
                  {travelPlan.zone &&
                    travelData[travelPlan.zone].states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                District
              </label>
              <div className="relative">
                <select
                  name="district"
                  value={travelPlan.district}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white disabled:bg-slate-50 disabled:cursor-not-allowed"
                  required
                  disabled={!travelPlan.state}
                >
                  <option value="">Select District</option>
                  {travelPlan.state &&
                    travelData[travelPlan.zone].districts[travelPlan.state].map(
                      (district) => (
                        <option key={district} value={district}>
                          {district}
                        </option>
                      )
                    )}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Taluk
              </label>
              <div className="relative">
                <select
                  name="taluk"
                  value={travelPlan.taluk}
                  onChange={handleInputChange}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 font-medium appearance-none cursor-pointer bg-white disabled:bg-slate-50 disabled:cursor-not-allowed"
                  required
                  disabled={!travelPlan.district}
                >
                  <option value="">Select Taluk</option>
                  {travelPlan.district &&
                    travelData[travelPlan.zone].taluks[travelPlan.district].map(
                      (taluk) => (
                        <option key={taluk} value={taluk}>
                          {taluk}
                        </option>
                      )
                    )}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Purpose of Visit
            </label>
            <textarea
              name="purpose"
              value={travelPlan.purpose}
              onChange={handleInputChange}
              className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 placeholder-slate-400 transition-all duration-200 resize-none"
              rows="4"
              placeholder="Describe the purpose of your visit in detail..."
              required
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Save Travel Plan
          </motion.button>
        </form>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-2xl font-semibold text-slate-800 mb-6">
          Saved Travel Plans
        </h3>
        {plans.length > 0 ? (
          <div className="grid gap-4">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="bg-red-100 text-red-700 border border-red-200 rounded-full px-3 py-1 text-sm font-semibold">
                        {plan.zone} Zone
                      </span>
                      <span className="text-slate-500 text-sm font-medium">
                        Created: {plan.createdAt}
                      </span>
                    </div>
                    <div className="text-lg font-bold text-slate-800 mb-2">
                      {plan.state} → {plan.district} → {plan.taluk}
                    </div>
                    <div className="text-slate-600 text-base">
                      <strong className="font-semibold">Purpose:</strong> {plan.purpose}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() =>
                      setPlans(plans.filter((p) => p.id !== plan.id))
                    }
                    className="text-slate-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors"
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
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center py-12 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200"
          >
            <div className="text-5xl mb-4">✈️</div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              No Travel Plans
            </h3>
            <p className="text-slate-500 text-base">
              Create your first travel plan to get started
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

function AdminActivities() {
  const [activities, setActivities] = useState(adminAssignedActivities);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const updateActivityStatus = (id, status) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, status } : activity
      )
    );
  };

  const handleViewDetails = (activity) => {
    setSelectedActivity(activity);
    setShowPopup(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700 border-green-200";
      case "in-progress": return "bg-red-100 text-red-700 border-red-200";
      case "pending": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-700 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low": return "bg-green-100 text-green-700 border-green-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="space-y-8"
      >
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">
            Admin Assigned Activities
          </h2>
          <p className="text-slate-600 text-base">
            Activities assigned to you by administration
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white shadow-xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <div className="text-3xl font-bold mb-1">
                {activities.filter((a) => a.status === "pending").length}
              </div>
              <div className="text-red-100 text-base font-medium">Pending</div>
            </div>
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <div className="text-3xl font-bold mb-1">
                {activities.filter((a) => a.status === "in-progress").length}
              </div>
              <div className="text-red-100 text-base font-medium">In Progress</div>
            </div>
            <div className="p-6 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
              <div className="text-3xl font-bold mb-1">
                {activities.filter((a) => a.status === "completed").length}
              </div>
              <div className="text-red-100 text-base font-medium">Completed</div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          {activities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-all duration-300 p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold border ${getPriorityColor(
                        activity.priority
                      )}`}
                    >
                      {activity.priority} priority
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold border ${getStatusColor(
                        activity.status
                      )}`}
                    >
                      {activity.status}
                    </span>
                    <span className="bg-red-100 text-red-700 border border-red-200 rounded-full px-3 py-1 text-sm font-semibold">
                      Assigned by: {activity.assignedBy}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-3">
                    {activity.title}
                  </h3>

                  <p className="text-slate-600 text-base mb-4 line-clamp-2">
                    {activity.description}
                  </p>

                  <div className="flex flex-wrap gap-6 text-sm text-slate-500 font-medium">
                    <div className="flex items-center gap-2">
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
                      <span>Assigned: {activity.assignedDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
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
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Deadline: {activity.deadline}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 min-w-[200px]">
                  <div className="relative">
                    <select
                      value={activity.status}
                      onChange={(e) =>
                        updateActivityStatus(activity.id, e.target.value)
                      }
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 text-slate-700 appearance-none cursor-pointer bg-white"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleViewDetails(activity)}
                    className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-md hover:shadow-lg"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <AnimatePresence>
        {showPopup && (
          <ActivityDetailsPopup
            activity={selectedActivity}
            onClose={() => {
              setShowPopup(false);
              setSelectedActivity(null);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default ZonalActivity;