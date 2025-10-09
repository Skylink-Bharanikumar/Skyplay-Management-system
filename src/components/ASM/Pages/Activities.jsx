import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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

function Activities({ activities, setActivities }) {
  const [activeTab, setActiveTab] = useState("daily");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 sm:p-8"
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
            Activity{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r  from-red-500 to-red-500 relative">
              Management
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
            Track, plan, and manage your professional activities
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden"
        >
          <div className="flex flex-wrap border-b border-slate-200 bg-slate-50/80 backdrop-blur-sm">
            {["daily", "weekly", "travel", "additional"].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ backgroundColor: "rgba(248, 250, 252, 0.9)" }}
                whileTap={{ scale: 0.98 }}
                className={`flex-1 min-w-[50%] sm:min-w-0 px-4 sm:px-6 py-4 font-medium text-sm sm:text-base transition-all duration-200 relative group ${
                  activeTab === tab
                    ? "text-red-600 bg-white"
                    : "text-slate-600 hover:text-slate-800"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"
                  />
                )}
                <span className="flex items-center justify-center gap-2">
                  {tab === "daily" && <>📊 Daily</>}
                  {tab === "weekly" && <>🎯 Weekly</>}
                  {tab === "travel" && <>✈️ Travel</>}
                  {tab === "additional" && <>📋 Additional</>}
                </span>
                <motion.div 
                  className={`absolute inset-0 rounded-lg transition-all duration-200 ${
                    activeTab === tab ? "bg-red-50/50" : "group-hover:bg-slate-100/50"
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
                  <DailyActivities
                    activities={activities}
                    setActivities={setActivities}
                  />
                </motion.div>
              )}
              {activeTab === "weekly" && (
                <motion.div
                  key="weekly"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <WeeklyPriorities
                    activities={activities}
                    setActivities={setActivities}
                  />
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
              {activeTab === "additional" && (
                <motion.div
                  key="additional"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                >
                  <AdditionalActivities
                    activities={activities}
                    setActivities={setActivities}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function DailyActivities({ activities, setActivities }) {
  const metrics =
    activities.dailyMetrics && activities.dailyMetrics.length > 0
      ? activities.dailyMetrics
      : [
          {
            id: 1,
            name: "Sales Calls",
            count: 0,
            target: 20,
            icon: "📞",
            color: "red",
          },
          {
            id: 2,
            name: "New Leads",
            count: 0,
            target: 15,
            icon: "🎯",
            color: "emerald",
          },
          {
            id: 3,
            name: "Meetings",
            count: 0,
            target: 8,
            icon: "👥",
            color: "violet",
          },
          {
            id: 4,
            name: "Proposals Sent",
            count: 0,
            target: 5,
            icon: "📄",
            color: "amber",
          },
        ];
  const [date, setDate] = useState(
    activities.date || new Date().toISOString().split("T")[0]
  );

  const updateMetric = (id, value) => {
    const updatedMetrics = metrics.map((m) =>
      m.id === id ? { ...m, count: Number(value) } : m
    );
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
      emerald: isBackground
        ? "bg-red-500"
        : "text-gray-600 border-gray-100",
      violet: isBackground
        ? "bg-red-500"
        : "text-gray-600 border-gray-100",
      amber: isBackground ? "bg-red-500" : "text-gray-600 border-gray-100",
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
          className="bg-white border border-slate-200 rounded-xl shadow-sm p-2"
        >
          <input
            type="date"
            value={date}
            onChange={handleDateChange}
            className="bg-transparent text-slate-700 border-0 focus:outline-none focus:ring-0 text-sm font-medium"
          />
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
              whileHover={{ y: -2 }}
              className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{metric.icon}</span>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`w-10 h-10 rounded-lg ${getColorClasses(
                    metric.color,
                    true
                  )} flex items-center justify-center text-white font-semibold text-sm`}
                >
                  {metric.count}
                </motion.div>
              </div>

              <h3 className="font-semibold text-slate-700 text-base mb-3">
                {metric.name}
              </h3>

              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-600 mb-2">
                  <span>Progress</span>
                  <span className="font-medium">{percentage}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.7, delay: index * 0.1 }}
                    className={`h-full ${getColorClasses(
                      metric.color,
                      true
                    )} rounded-full`}
                  />
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Target: {metric.target}
                </div>
              </div>

              <motion.input
                type="number"
                min="0"
                value={metric.count}
                onChange={(e) => updateMetric(metric.id, e.target.value)}
                whileFocus={{ scale: 1.02 }}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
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
        className="bg-gradient-to-r from-red-400 to-red-500 rounded-xl p-6 text-white"
      >
        <h3 className="text-lg font-semibold mb-4">Today's Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm"
            >
              <div className="text-xl font-bold">{metric.count}</div>
              <div className="text-red-100 text-xs">{metric.name}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function WeeklyPriorities({ activities, setActivities }) {
  const [priorities, setPriorities] = useState(
    activities.weeklyPriorities || []
  );
  const [newPriority, setNewPriority] = useState("");

  const addPriority = () => {
    if (newPriority.trim()) {
      const newPriorityObj = {
        id: Date.now(),
        text: newPriority,
        completed: false,
        createdAt: new Date().toLocaleDateString(),
      };
      const updatedPriorities = [...priorities, newPriorityObj];
      setPriorities(updatedPriorities);
      setActivities({ ...activities, weeklyPriorities: updatedPriorities });
      setNewPriority("");
    }
  };

  const togglePriority = (id) => {
    const updatedPriorities = priorities.map((priority) =>
      priority.id === id
        ? { ...priority, completed: !priority.completed }
        : priority
    );
    setPriorities(updatedPriorities);
    setActivities({ ...activities, weeklyPriorities: updatedPriorities });
  };

  const deletePriority = (id) => {
    const updatedPriorities = priorities.filter(
      (priority) => priority.id !== id
    );
    setPriorities(updatedPriorities);
    setActivities({ ...activities, weeklyPriorities: updatedPriorities });
  };

  const completedCount = priorities.filter((p) => p.completed).length;
  const completionPercentage =
    priorities.length > 0
      ? Math.round((completedCount / priorities.length) * 100)
      : 0;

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
          Weekly Priorities
        </h2>
        <p className="text-slate-600 text-base">
          Focus on what matters most this week
        </p>
      </motion.div>

      {priorities.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-white"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Weekly Progress</h3>
              <p className="text-emerald-100 text-sm">
                {completedCount} of {priorities.length} priorities completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">{completionPercentage}%</div>
              <div className="text-emerald-200 text-xs">Complete</div>
            </div>
          </div>
          <div className="w-full bg-emerald-400/50 rounded-full h-2 mt-3">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 0.8 }}
              className="h-full bg-white rounded-full"
            />
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-6"
      >
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <motion.input
            type="text"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addPriority()}
            whileFocus={{ scale: 1.01 }}
            className="flex-1 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
            placeholder="Add a new weekly priority..."
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addPriority}
            disabled={!newPriority.trim()}
            className="bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
          >
            Add Priority
          </motion.button>
        </div>

        <div className="space-y-3">
          {priorities.length > 0 ? (
            priorities.map((priority, index) => (
              <motion.div
                key={priority.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                  priority.completed
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-slate-50 border-slate-200 hover:border-red-200"
                }`}
              >
                <div className="flex items-center flex-1">
                  <motion.input
                    type="checkbox"
                    checked={priority.completed}
                    onChange={() => togglePriority(priority.id)}
                    whileHover={{ scale: 1.1 }}
                    className="h-5 w-5 text-red-500 rounded focus:ring-red-500 mr-3"
                  />
                  <div className="flex-1">
                    <span
                      className={`text-sm font-medium ${
                        priority.completed
                          ? "text-emerald-600 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {priority.text}
                    </span>
                    {priority.createdAt && (
                      <div className="text-xs text-slate-500 mt-1">
                        Added on {priority.createdAt}
                      </div>
                    )}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deletePriority(priority.id)}
                  className="text-slate-400 hover:text-red-500 p-1 rounded transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center py-8"
            >
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-lg font-medium text-slate-800 mb-1">
                No Priorities Set
              </h3>
              <p className="text-slate-500 text-sm">
                Add your first weekly priority to get started
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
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
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-6"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Zone
              </label>
              <select
                name="zone"
                value={travelPlan.zone}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                required
              >
                <option value="">Select Zone</option>
                <option value="North">North Zone</option>
                <option value="South">South Zone</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                State
              </label>
              <select
                name="state"
                value={travelPlan.state}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm disabled:bg-slate-50"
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
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                District
              </label>
              <select
                name="district"
                value={travelPlan.district}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm disabled:bg-slate-50"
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
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Taluk
              </label>
              <select
                name="taluk"
                value={travelPlan.taluk}
                onChange={handleInputChange}
                className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm disabled:bg-slate-50"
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
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Purpose of Visit
            </label>
            <textarea
              name="purpose"
              value={travelPlan.purpose}
              onChange={handleInputChange}
              className="w-full border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
              rows="3"
              placeholder="Describe the purpose of your visit in detail..."
              required
            ></textarea>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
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
        <h3 className="text-xl font-semibold text-slate-800 mb-4">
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
                className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="bg-red-100 text-red-700 rounded-full px-2 py-1 text-xs font-medium">
                        {plan.zone} Zone
                      </span>
                      <span className="text-slate-500 text-xs">
                        Created: {plan.createdAt}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-slate-800 mb-2">
                      {plan.state} → {plan.district} → {plan.taluk}
                    </div>
                    <div className="text-slate-600 text-sm">
                      <strong>Purpose:</strong> {plan.purpose}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setPlans(plans.filter((p) => p.id !== plan.id))}
                    className="text-slate-400 hover:text-red-500 p-1 rounded transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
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
            className="text-center py-8 bg-slate-50 rounded-xl border border-slate-200"
          >
            <div className="text-4xl mb-3">✈️</div>
            <h3 className="text-lg font-medium text-slate-800 mb-1">
              No Travel Plans
            </h3>
            <p className="text-slate-500 text-sm">
              Create your first travel plan to get started
            </p>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

function AdditionalActivities({ activities, setActivities }) {
  const [tasks, setTasks] = useState(activities.additionalTasks || []);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim()) {
      const newTaskObj = {
        id: Date.now(),
        text: newTask,
        completed: false,
        createdAt: new Date().toLocaleDateString(),
      };
      const updatedTasks = [...tasks, newTaskObj];
      setTasks(updatedTasks);
      setActivities({ ...activities, additionalTasks: updatedTasks });
      setNewTask("");
    }
  };

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    setActivities({ ...activities, additionalTasks: updatedTasks });
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    setActivities({ ...activities, additionalTasks: updatedTasks });
  };

  const completedTasks = tasks.filter((task) => task.completed).length;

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
          Additional Activities
        </h2>
        <p className="text-slate-600 text-base">
          Track miscellaneous tasks and activities
        </p>
      </motion.div>

      {tasks.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-red-500 to-indigo-500 rounded-xl p-6 text-white"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold">Task Overview</h3>
              <p className="text-red-100 text-sm">
                {completedTasks} of {tasks.length} tasks completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold">
                {tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%
              </div>
              <div className="text-red-200 text-xs">Completion Rate</div>
            </div>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl border border-slate-200 shadow-sm p-6"
      >
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <motion.input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            whileFocus={{ scale: 1.01 }}
            className="flex-1 border border-slate-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
            placeholder="Add a new task or activity..."
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addTask}
            disabled={!newTask.trim()}
            className="bg-red-500 hover:bg-red-600 disabled:bg-slate-300 text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
          >
            Add Task
          </motion.button>
        </div>

        <div className="space-y-3">
          {tasks.length > 0 ? (
            tasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 ${
                  task.completed
                    ? "bg-red-50 border-red-200"
                    : "bg-slate-50 border-slate-200 hover:border-red-200"
                }`}
              >
                <div className="flex items-center flex-1">
                  <motion.input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    whileHover={{ scale: 1.1 }}
                    className="h-5 w-5 text-red-500 rounded focus:ring-red-500 mr-3"
                  />
                  <div className="flex-1">
                    <span
                      className={`text-sm font-medium ${
                        task.completed
                          ? "text-red-600 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {task.text}
                    </span>
                    {task.createdAt && (
                      <div className="text-xs text-slate-500 mt-1">
                        Added on {task.createdAt}
                      </div>
                    )}
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => deleteTask(task.id)}
                  className="text-slate-400 hover:text-red-500 p-1 rounded transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center py-8"
            >
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-lg font-medium text-slate-800 mb-1">
                No Additional Tasks
              </h3>
              <p className="text-slate-500 text-sm">
                Add your first task to get started
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default Activities;