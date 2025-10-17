import { useState } from "react";
import { motion } from "framer-motion";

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

export default WeeklyPriorities;