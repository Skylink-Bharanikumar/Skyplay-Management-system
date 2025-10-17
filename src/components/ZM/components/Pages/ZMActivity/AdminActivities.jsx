import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DailyPerformance from "./DailyPerformance";
import AssignActivity from "./AssignActivity";
import TravelPlans from "./TravelPlans";
import AdminActivities from "./AdminActivities";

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

export default ZonalActivity;