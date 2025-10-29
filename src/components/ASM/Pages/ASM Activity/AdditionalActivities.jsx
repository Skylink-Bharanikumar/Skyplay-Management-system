import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
  const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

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
          <span className="text-white text-xl">📋</span>
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">
            Additional Activities
          </h2>
          <p className="text-gray-600 text-base mt-1">
            Track miscellaneous tasks and activities
          </p>
        </div>
      </motion.div>

      {/* Progress Overview */}
      {tasks.length > 0 && (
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
              <h3 className="text-xl font-semibold mb-2">Task Overview</h3>
              <p className="text-red-100 text-sm">
                {completedTasks} of {tasks.length} tasks completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{completionRate}%</div>
              <div className="text-red-200 text-sm font-medium">Completion Rate</div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-red-400/30 rounded-full h-3 mt-6 relative z-10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionRate}%` }}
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
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTask()}
            whileFocus={{ scale: 1.02 }}
            className="flex-1 border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft"
            placeholder="What task would you like to add?"
          />
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 8px 25px rgba(239, 68, 68, 0.15)"
            }}
            whileTap={{ scale: 0.95 }}
            onClick={addTask}
            disabled={!newTask.trim()}
            className="bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-soft hover:shadow-soft-hover disabled:shadow-none"
          >
            Add Task
          </motion.button>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          <AnimatePresence>
            {tasks.length > 0 ? (
              tasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  index={index}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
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

// Task Item Component
function TaskItem({ task, index, onToggle, onDelete }) {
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
        task.completed
          ? "bg-emerald-50/80 border-emerald-200 shadow-soft"
          : "bg-white border-gray-200 shadow-soft hover:shadow-soft-hover hover:border-red-200"
      }`}
    >
      <div className="flex items-center flex-1 min-w-0">
        {/* Custom Checkbox */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative"
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="sr-only"
          />
          <div 
            className={`w-6 h-6 rounded-xl border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
              task.completed
                ? "bg-emerald-500 border-emerald-500 shadow-sm"
                : "bg-white border-gray-300 hover:border-red-400 shadow-soft"
            }`}
          >
            {task.completed && (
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

        {/* Task Content */}
        <div className="flex-1 ml-4 min-w-0">
          <span
            className={`text-sm font-medium transition-all duration-200 ${
              task.completed
                ? "text-emerald-700 line-through"
                : "text-gray-700 group-hover:text-gray-900"
            }`}
          >
            {task.text}
          </span>
          {task.createdAt && (
            <div className="flex items-center gap-2 mt-2">
              <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs text-gray-500">
                Added on {task.createdAt}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Delete Button */}
      <motion.button
        initial={{ opacity: 0.7, scale: 0.9 }}
        animate={{ 
          opacity: isHovered ? 1 : 0.7,
          scale: isHovered ? 1.1 : 1
        }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => onDelete(task.id)}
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
        📋
      </motion.div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        No Additional Tasks
      </h3>
      <p className="text-gray-500 text-sm max-w-sm mx-auto leading-relaxed mb-6">
        Start by adding tasks to keep track of your miscellaneous activities and responsibilities.
      </p>
      
      {/* Quick Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-red-50 to-rose-50 rounded-2xl p-6 border border-red-200 max-w-md mx-auto"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <span className="text-red-600 text-lg">💡</span>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Quick Tips</h4>
            <p className="text-xs text-gray-600">Make the most of your task tracking</p>
          </div>
        </div>
        <div className="text-left space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></div>
            <span className="text-xs text-gray-600">
              Break down large projects into smaller, actionable tasks
            </span>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></div>
            <span className="text-xs text-gray-600">
              Use this for follow-ups, reminders, and ad-hoc activities
            </span>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-400 rounded-full mt-1.5 flex-shrink-0"></div>
            <span className="text-xs text-gray-600">
              Mark tasks complete to track your daily progress
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AdditionalActivities;