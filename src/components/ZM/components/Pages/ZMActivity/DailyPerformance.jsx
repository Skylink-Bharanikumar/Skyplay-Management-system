import { motion } from "framer-motion";
import { useState } from "react";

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

  const [metrics, setMetrics] = useState(defaultMetrics);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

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
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                  {metric.icon}
                </span>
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
              <div className="text-red-100 text-sm font-medium">
                {metric.name}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default DailyPerformance;