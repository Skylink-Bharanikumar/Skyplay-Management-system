import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
      {/* Header */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-soft">
          <span className="text-white text-xl">🎯</span>
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">
            Weekly Priorities
          </h2>
          <p className="text-gray-600 text-base mt-1">
            Focus on what matters most this week
          </p>
        </div>
      </motion.div>

      {/* Progress Card */}
      {priorities.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-r from-red-500 to-rose-600 rounded-2xl p-8 text-white shadow-soft relative overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full" />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">Weekly Progress</h3>
              <p className="text-red-100 text-sm">
                {completedCount} of {priorities.length} priorities completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{completionPercentage}%</div>
              <div className="text-red-200 text-sm font-medium">Complete</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-red-400/30 rounded-full h-3 mt-6 relative z-10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full bg-white rounded-full shadow-sm"
            />
          </div>
        </motion.div>
      )}

      {/* Main Content Card */}
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-soft p-8"
      >
        {/* Input Section */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <motion.input
            type="text"
            value={newPriority}
            onChange={(e) => setNewPriority(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addPriority()}
            whileFocus={{ scale: 1.02 }}
            className="flex-1 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft"
            placeholder="What's your priority for this week?"
          />
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 8px 25px rgba(239, 68, 68, 0.15)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={addPriority}
            disabled={!newPriority.trim()}
            className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-soft hover:shadow-soft-hover disabled:shadow-none"
          >
            Add Priority
          </motion.button>
        </div>

        {/* Priorities List */}
        <div className="space-y-4">
          <AnimatePresence>
            {priorities.length > 0 ? (
              priorities.map((priority, index) => (
                <PriorityItem
                  key={priority.id}
                  priority={priority}
                  index={index}
                  onToggle={togglePriority}
                  onDelete={deletePriority}
                />
              ))
            ) : (
              <EmptyState />
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Priority Item Component
function PriorityItem({ priority, index, onToggle, onDelete }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`flex items-center justify-between p-6 rounded-2xl border transition-all duration-300 group ${
        priority.completed
          ? "bg-emerald-50/80 border-emerald-200 shadow-soft"
          : "bg-white border-gray-200 shadow-soft hover:shadow-soft-hover hover:border-red-200"
      }`}
    >
      <div className="flex items-center flex-1 min-w-0">
        {/* Checkbox */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative"
        >
          <input
            type="checkbox"
            checked={priority.completed}
            onChange={() => onToggle(priority.id)}
            className="sr-only"
          />
          <div 
            className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
              priority.completed
                ? "bg-emerald-500 border-emerald-500 shadow-sm"
                : "bg-white border-gray-300 hover:border-red-400 shadow-soft"
            }`}
          >
            {priority.completed && (
              <motion.svg
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </motion.svg>
            )}
          </div>
        </motion.div>

        {/* Text Content */}
        <div className="flex-1 ml-4 min-w-0">
          <span
            className={`text-sm font-medium transition-all duration-200 ${
              priority.completed
                ? "text-emerald-700 line-through"
                : "text-gray-700 group-hover:text-gray-900"
            }`}
          >
            {priority.text}
          </span>
          {priority.createdAt && (
            <div className="flex items-center gap-2 mt-2">
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs text-gray-500">
                Added on {priority.createdAt}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Delete Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: isHovered ? 1 : 0.7,
          scale: isHovered ? 1.1 : 1
        }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onDelete(priority.id)}
        className="text-gray-400 hover:text-red-500 p-2 rounded-xl transition-all duration-200 hover:bg-red-50 ml-3"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
      </motion.button>
    </motion.div>
  );
}

// Empty State Component
function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-center py-12"
    >
      <motion.div
        animate={{ 
          y: [0, -8, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2
        }}
        className="text-6xl mb-6"
      >
        🎯
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        No Priorities Set
      </h3>
      <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed">
        Start by adding your first weekly priority to stay focused on what matters most.
      </p>
      
      {/* Quick Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 p-4 bg-gray-50 rounded-2xl border border-gray-200 max-w-md mx-auto"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center">
            <span className="text-red-600 text-sm">💡</span>
          </div>
          <span className="text-sm font-medium text-gray-900">Quick Tip</span>
        </div>
        <p className="text-xs text-gray-600 text-left">
          Break down big goals into actionable weekly priorities. Focus on 3-5 key items each week for maximum productivity.
        </p>
      </motion.div>
    </motion.div>
  );
}

export default WeeklyPriorities;