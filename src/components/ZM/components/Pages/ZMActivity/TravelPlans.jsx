import { motion } from "framer-motion";
import { useState } from "react";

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
                      d="M19 9l-7 7-7-7"
                    />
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
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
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
                      d="M19 9l-7 7-7-7"
                    />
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
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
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
                      d="M19 9l-7 7-7-7"
                    />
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
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none">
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
                      d="M19 9l-7 7-7-7"
                    />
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
                      <strong className="font-semibold">Purpose:</strong>{" "}
                      {plan.purpose}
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

export default TravelPlans;