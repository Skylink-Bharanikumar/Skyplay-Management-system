// Activities.js
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DailyActivities from "./DailyActivities";
import WeeklyPriorities from "./WeeklyPriorities";
import TravelPlans from "./TravelPlans";
import AdditionalActivities from "./AdditionalActivities";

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
        className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Activity{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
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
  );
}

// Tab Navigation Component
function TabNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { key: "daily", label: "📊 Daily Tasks" },
    { key: "weekly", label: "🎯 Weekly" },
    { key: "travel", label: "✈️ Travel" },
    { key: "additional", label: "📋 Additional" },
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

export default Activities;