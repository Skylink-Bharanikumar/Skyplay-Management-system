import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { travelData } from "./travelData";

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
      {/* Header */}
      <motion.div
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-soft">
          <span className="text-white text-xl">✈️</span>
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900 tracking-tight">
            Travel Planning
          </h2>
          <p className="text-gray-600 text-base mt-1">
            Plan your business trips with detailed location mapping
          </p>
        </div>
      </motion.div>

      {/* Form Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-soft p-8"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Location Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Zone
              </label>
              <motion.select
                name="zone"
                value={travelPlan.zone}
                onChange={handleInputChange}
                whileFocus={{ scale: 1.02 }}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft bg-white"
                required
              >
                <option value="">Select Zone</option>
                <option value="North">North Zone</option>
                <option value="South">South Zone</option>
              </motion.select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                State
              </label>
              <motion.select
                name="state"
                value={travelPlan.state}
                onChange={handleInputChange}
                whileFocus={{ scale: 1.02 }}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft bg-white disabled:bg-gray-50 disabled:text-gray-400"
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
              </motion.select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                District
              </label>
              <motion.select
                name="district"
                value={travelPlan.district}
                onChange={handleInputChange}
                whileFocus={{ scale: 1.02 }}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft bg-white disabled:bg-gray-50 disabled:text-gray-400"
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
              </motion.select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Taluk
              </label>
              <motion.select
                name="taluk"
                value={travelPlan.taluk}
                onChange={handleInputChange}
                whileFocus={{ scale: 1.02 }}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft bg-white disabled:bg-gray-50 disabled:text-gray-400"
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
              </motion.select>
            </div>
          </div>

          {/* Purpose Section */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Purpose of Visit
            </label>
            <motion.textarea
              name="purpose"
              value={travelPlan.purpose}
              onChange={handleInputChange}
              whileFocus={{ scale: 1.01 }}
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-400 text-sm transition-all duration-200 shadow-soft resize-none"
              rows="4"
              placeholder="Describe the purpose of your visit in detail..."
              required
            ></motion.textarea>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ 
              scale: 1.02,
              boxShadow: "0 8px 25px rgba(239, 68, 68, 0.15)"
            }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white px-8 py-4 rounded-2xl font-semibold text-sm transition-all duration-200 shadow-soft hover:shadow-soft-hover"
          >
            Save Travel Plan
          </motion.button>
        </form>
      </motion.div>

      {/* Saved Plans Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-900">
            Saved Travel Plans
          </h3>
          {plans.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-red-100 text-red-700 rounded-xl px-3 py-1 text-sm font-medium border border-red-200 shadow-soft"
            >
              {plans.length} plan{plans.length !== 1 ? 's' : ''}
            </motion.span>
          )}
        </div>

        <AnimatePresence>
          {plans.length > 0 ? (
            <div className="grid gap-6">
              {plans.map((plan, index) => (
                <TravelPlanCard
                  key={plan.id}
                  plan={plan}
                  index={index}
                  onDelete={(id) => setPlans(plans.filter((p) => p.id !== id))}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

// Travel Plan Card Component
function TravelPlanCard({ plan, index, onDelete }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ delay: index * 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white rounded-2xl border border-gray-100 shadow-soft hover:shadow-soft-hover p-6 transition-all duration-300 group"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header with Zone and Date */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl px-3 py-1.5 text-xs font-semibold shadow-soft border border-red-600"
            >
              {plan.zone} Zone
            </motion.span>
            <div className="flex items-center gap-2 text-gray-500 text-xs">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Created: {plan.createdAt}</span>
            </div>
          </div>

          {/* Location Path */}
          <div className="flex items-center gap-2 mb-4">
            <motion.div
              animate={{ x: isHovered ? [0, -2, 0] : 0 }}
              transition={{ duration: 0.5 }}
              className="w-8 h-8 bg-red-100 rounded-xl flex items-center justify-center"
            >
              <span className="text-red-600 text-sm">📍</span>
            </motion.div>
            <div className="text-sm font-semibold text-gray-800">
              {plan.state} → {plan.district} → {plan.taluk}
            </div>
          </div>

          {/* Purpose */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-sm font-semibold text-gray-700">Purpose</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {plan.purpose}
            </p>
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
          onClick={() => onDelete(plan.id)}
          className="text-gray-400 hover:text-red-500 p-2 rounded-xl transition-all duration-200 hover:bg-red-50 flex-shrink-0"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </div>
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
      className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-soft"
    >
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2
        }}
        className="text-7xl mb-6"
      >
        ✈️
      </motion.div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        No Travel Plans
      </h3>
      <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed mb-6">
        Create your first travel plan to organize your business trips efficiently.
      </p>
      
      {/* Quick Tips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-r from-red-50 to-rose-50 rounded-2xl p-6 border border-red-200 max-w-md mx-auto"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <span className="text-red-600 text-lg">💡</span>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Planning Tip</h4>
            <p className="text-xs text-gray-600">Start with your zone and work downwards</p>
          </div>
        </div>
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>Select your zone first to enable states</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>Choose state to see available districts</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <span>District selection enables taluk options</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default TravelPlans;