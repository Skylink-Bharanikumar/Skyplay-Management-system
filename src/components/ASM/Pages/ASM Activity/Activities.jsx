// Activities.js - Enhanced Professional Version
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
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100/80 p-6 sm:p-8"
    >
      <div className="max-w-10xl mx-auto">
        <Header />
        
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl shadow-soft border border-gray-200/60 overflow-hidden"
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
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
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
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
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
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <TravelPlans />
                </motion.div>
              )}
              {activeTab === "additional" && (
                <motion.div
                  key="additional"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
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
      className="mb-12"
    >
      <div className="flex items-center gap-6 mb-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-16 h-16 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-soft"
        >
          <span className="text-white text-2xl">🚀</span>
        </motion.div>
        <div>
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 tracking-tight"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            Activity{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 relative">
              Management
              <motion.span 
                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-rose-500 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              />
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-600 text-lg sm:text-xl mt-4"
          >
            Track, plan, and manage your professional activities
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}

// Stat Card Component
function StatCard({ icon, value, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="bg-white rounded-2xl p-4 border border-gray-200 shadow-soft hover:shadow-soft-hover transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-red-50 to-rose-100 rounded-xl flex items-center justify-center">
          <span className="text-lg">{icon}</span>
        </div>
        <div>
          <div className="text-sm font-semibold text-gray-900">{value}</div>
          <div className="text-xs text-gray-500">{label}</div>
        </div>
      </div>
    </motion.div>
  );
}

// Tab Navigation Component
function TabNavigation({ activeTab, setActiveTab }) {
  const tabs = [
    { key: "daily", label: "Daily Tasks", icon: "📊", description: "Manage daily activities" },
    { key: "weekly", label: "Weekly Priorities", icon: "🎯", description: "Set weekly goals" },
    { key: "travel", label: "Travel Plans", icon: "✈️", description: "Plan business trips" },
    { key: "additional", label: "Additional Tasks", icon: "📋", description: "Track miscellaneous" },
  ];

  return (
    <div className="flex flex-wrap border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100/50 backdrop-blur-sm px-6">
      {tabs.map((tab) => (
        <motion.button
          key={tab.key}
          whileHover={{ 
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            y: -2
          }}
          whileTap={{ scale: 0.98 }}
          className={`flex-1 min-w-[50%] sm:min-w-0 px-4 sm:px-6 py-5 font-medium text-sm sm:text-base transition-all duration-200 relative group overflow-hidden ${
            activeTab === tab.key
              ? "text-red-600 bg-white shadow-sm"
              : "text-gray-600 hover:text-gray-800"
          }`}
          onClick={() => setActiveTab(tab.key)}
        >
          {/* Active Tab Indicator */}
          {activeTab === tab.key && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-rose-600 rounded-t-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}

          {/* Background Glow */}
          {activeTab === tab.key && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-red-50/30 to-rose-50/30"
            />
          )}

          <div className="relative z-10">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                <motion.span
                  animate={activeTab === tab.key ? { scale: 1.2 } : { scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="text-lg"
                >
                  {tab.icon}
                </motion.span>
                <span className="font-semibold">{tab.label}</span>
              </div>
              <motion.span
                initial={{ opacity: 0, height: 0 }}
                animate={{ 
                  opacity: activeTab === tab.key ? 1 : 0,
                  height: activeTab === tab.key ? "auto" : 0
                }}
                className="text-xs text-gray-500 text-center"
              >
                {tab.description}
              </motion.span>
            </div>
          </div>

          {/* Hover Effect */}
          <motion.div
            className={`absolute inset-0 rounded-lg transition-all duration-200 ${
              activeTab === tab.key 
                ? "bg-gradient-to-r from-red-50/40 to-rose-50/40" 
                : "group-hover:bg-white/60"
            }`}
            initial={false}
          />
        </motion.button>
      ))}
    </div>
  );
}

export default Activities;