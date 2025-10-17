import { useState } from "react";
import { motion } from "framer-motion";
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

export default TravelPlans;