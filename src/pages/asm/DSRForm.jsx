import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const metrics = [
  { key: "applications", label: "Applications" },
  { key: "pop", label: "POP" },
  { key: "e_sign", label: "E-Sign" },
  { key: "calls", label: "Calls" },
  { key: "new_live_partners", label: "New Live Partners" },
  { key: "activations", label: "Activations" },
  { key: "sd_collection", label: "SD Collection" },
  { key: "new_taluk", label: "New Taluk" },
  { key: "custom", label: "Custom" },
];

function getPerformance(target, achieved) {
  if (!target || !achieved) return "";
  const t = Number(target);
  const a = Number(achieved);
  if (t === 0) return "";
  if (a >= t) return "Best";
  if (a >= t * 0.8) return "Good";
  if (a >= t * 0.6) return "Fair";
  return "Poor";
}

function calculatePercentage(target, achieved) {
  if (!target || !achieved || target === 0) return 0;
  return Math.min(100, Math.round((achieved / target) * 100));
}

export default function DSRForm() {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    remarks: "",
    ...Object.fromEntries(
      metrics.flatMap((m) => [
        [`${m.key}_target`, ""],
        [`${m.key}_achieved`, ""],
      ])
    ),
  });
  const [lockedTargets, setLockedTargets] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showPerformanceChart, setShowPerformanceChart] = useState(false);
  const [previousDaysData, setPreviousDaysData] = useState([]);
  const [selectedPerformanceDate, setSelectedPerformanceDate] = useState(null);
  const [viewPerformanceData, setViewPerformanceData] = useState(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Sample ASM profile data
  const asmProfile = {
    name: "Rajesh Kumar",
    role: "Area Sales Manager",
    region: "South Zone",
    employeeId: "SKY-ASM-2378",
    email: "rajesh.kumar@skylink.net.in",
    phone: "+91 9876543210",
  };

  // Load sample previous data (in a real app, this would come from an API)
  useEffect(() => {
    // Generate sample previous data
    const sampleData = [];
    const today = new Date();

    for (let i = 1; i <= 5; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);

      const dayData = { date: date.toISOString().split("T")[0] };
      metrics.forEach((metric) => {
        dayData[`${metric.key}_target`] = Math.floor(Math.random() * 20) + 5;
        dayData[`${metric.key}_achieved`] = Math.floor(Math.random() * 25);
      });

      sampleData.push(dayData);
    }

    setPreviousDaysData(sampleData);
  }, []);

  // Close profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Prevent editing targets if locked
    if (lockedTargets && name.endsWith("_target")) return;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!lockedTargets) {
      setLockedTargets(true);
      alert("Targets locked! Now fill achievements at day closing.");
    } else {
      alert("DSR submitted successfully!");
      // Optionally, send data to backend here
    }
  };

  const handleLogout = () => {
    // In a real app, clear authentication tokens here
    navigate("/");
  };

  const handleViewProfile = () => {
    alert("Opening profile details...");
    setShowProfileMenu(false);
  };

  const handleResetForm = () => {
    if (window.confirm("Are you sure you want to reset all fields?")) {
      setFormData({
        date: new Date().toISOString().split("T")[0],
        remarks: "",
        ...Object.fromEntries(
          metrics.flatMap((m) => [
            [`${m.key}_target`, ""],
            [`${m.key}_achieved`, ""],
          ])
        ),
      });
      setLockedTargets(false);
    }
  };

  const handleViewPerformance = (date) => {
    setSelectedPerformanceDate(date);
    const data = previousDaysData.find((d) => d.date === date);
    setViewPerformanceData(data || null);
  };

  const PerformanceBar = ({ target, achieved, metric }) => {
    const percentage = calculatePercentage(target, achieved);
    let barColor = "bg-red-500";

    if (percentage >= 100) barColor = "bg-green-500";
    else if (percentage >= 80) barColor = "bg-blue-500";
    else if (percentage >= 60) barColor = "bg-yellow-500";

    return (
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
        <div
          className={`${barColor} h-2.5 rounded-full`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#ECEDFF]">
      {/* Header with Profile */}
      <header className="bg-gradient-to-r from-[#D50E00] to-[#a30b00] text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">Skylink ASM Portal</h1>
            <p className="text-sm opacity-90">Daily Sales Report System</p>
          </div>

          <div className="relative" ref={profileRef}>
            <button
              className="flex items-center space-x-2 bg-white/20 p-2 rounded-lg hover:bg-white/30 transition"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <div className="w-8 h-8 bg-white text-[#D50E00] rounded-full flex items-center justify-center font-bold">
                {asmProfile.name.charAt(0)}
              </div>
              <span>{asmProfile.name}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-900">
                    {asmProfile.name}
                  </p>
                  <p className="text-xs text-gray-500">{asmProfile.role}</p>
                </div>

                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={handleViewProfile}
                >
                  View Profile
                </button>

                <button
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  onClick={() => setShowPerformanceChart(!showPerformanceChart)}
                >
                  {showPerformanceChart
                    ? "Hide Performance"
                    : "View Performance"}
                </button>

                <div className="border-t border-gray-100"></div>

                <button
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="container mx-auto p-4 flex flex-col md:flex-row items-start justify-center">
        {/* Form Section */}
        <div className="w-full md:w-1/2 max-w-2xl bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border-none p-4 sm:p-6 mb-6 md:mb-0 md:mr-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-[#D50E00]">
              ASM Daily Sales Report
            </h2>
            <button
              className="text-sm text-[#D50E00] hover:underline"
              onClick={handleResetForm}
            >
              Reset Form
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-medium mb-1 text-[#D50E00]">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] transition-all duration-300"
                  required
                  disabled={lockedTargets}
                />
              </div>
              <div>
                <label className="block font-medium mb-1 text-[#D50E00]">
                  Remarks
                </label>
                <input
                  type="text"
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  className="w-full border border-black rounded px-3 py-2 focus:outline-none focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] transition-all duration-300"
                  disabled={
                    lockedTargets &&
                    !Object.keys(formData).some(
                      (k) => k.endsWith("_achieved") && !formData[k]
                    )
                  }
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full mt-4 bg-white rounded-lg border border-[#D50E00]/10">
                <thead>
                  <tr>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-left">
                      Metric
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Target
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Achieved
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Progress
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.map((metric) => {
                    const target = formData[`${metric.key}_target`];
                    const achieved = formData[`${metric.key}_achieved`];
                    const percentage = calculatePercentage(target, achieved);

                    return (
                      <tr
                        key={metric.key}
                        className="hover:bg-[#D50E00]/10 transition"
                      >
                        <td className="px-2 py-2 border-b border-[#D50E00]/10">
                          {metric.label}
                        </td>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10">
                          <input
                            type="number"
                            name={`${metric.key}_target`}
                            value={formData[`${metric.key}_target`]}
                            onChange={handleChange}
                            className="w-full border border-black rounded px-2 py-1 focus:outline-none focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] transition-all duration-300"
                            min="0"
                            disabled={lockedTargets}
                          />
                        </td>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10">
                          <input
                            type="number"
                            name={`${metric.key}_achieved`}
                            value={formData[`${metric.key}_achieved`]}
                            onChange={handleChange}
                            className="w-full border border-black rounded px-2 py-1 focus:outline-none focus:border-[#D50E00] focus:ring-2 focus:ring-[#D50E00] transition-all duration-300"
                            min="0"
                            disabled={!lockedTargets}
                          />
                        </td>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10 text-center">
                          {target && achieved && (
                            <div className="flex items-center justify-center space-x-2">
                              <div className="w-16">
                                <PerformanceBar
                                  target={target}
                                  achieved={achieved}
                                  metric={metric.key}
                                />
                              </div>
                              <span className="text-xs font-medium">
                                {percentage}%
                              </span>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#D50E00] to-[#a30b00] text-white font-bold py-2 px-4 rounded hover:from-[#a30b00] hover:to-[#D50E00] transition-all duration-300"
            >
              {lockedTargets ? "Submit DSR" : "Lock Targets"}
            </button>
          </form>
        </div>

        {/* Right Side: Performance Table and Charts */}
        <div className="w-full md:w-1/2 max-w-md space-y-6">
          {lockedTargets && (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#D50E00]/20 p-4 sm:p-6">
              <h3 className="text-lg font-bold mb-4 text-center text-[#D50E00]">
                Today's Performance
              </h3>
              <table className="min-w-full bg-white rounded-lg border border-[#D50E00]/10">
                <thead>
                  <tr>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-left">
                      Metric
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Target
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Achieved
                    </th>
                    <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                      Performance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {metrics.map((metric) => {
                    const target = formData[`${metric.key}_target`];
                    const achieved = formData[`${metric.key}_achieved`];
                    const perf = getPerformance(target, achieved);
                    let perfColor = "";
                    if (perf === "Best")
                      perfColor = "bg-green-100 text-green-700 font-bold";
                    else if (perf === "Good")
                      perfColor = "bg-blue-100 text-blue-700 font-semibold";
                    else if (perf === "Fair")
                      perfColor = "bg-yellow-100 text-yellow-700 font-semibold";
                    else if (perf === "Poor")
                      perfColor = "bg-red-100 text-red-700 font-semibold";
                    return (
                      <tr key={metric.key}>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10">
                          {metric.label}
                        </td>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10 text-center">
                          {target}
                        </td>
                        <td className="px-2 py-2 border-b border-[#D50E00]/10 text-center">
                          {achieved}
                        </td>
                        <td
                          className={`px-2 py-2 border-b border-[#D50E00]/10 text-center rounded ${perfColor}`}
                        >
                          {perf && (
                            <>
                              {perf === "Best" && "Best Performance"}
                              {perf === "Good" && "Good Performance"}
                              {perf === "Fair" && "Fair Performance"}
                              {perf === "Poor" && "Poor Performance"}
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {showPerformanceChart && (
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#D50E00]/20 p-4 sm:p-6">
              <h3 className="text-lg font-bold mb-4 text-center text-[#D50E00]">
                Performance Trend (Last 5 Days)
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {metrics.slice(0, 3).map((metric) => (
                  <div key={metric.key} className="bg-gray-50 p-3 rounded-lg">
                    <h4 className="text-sm font-medium text-[#D50E00] mb-2">
                      {metric.label}
                    </h4>
                    <div className="flex items-end h-32 space-x-1">
                      {previousDaysData.map((day, index) => {
                        const target = day[`${metric.key}_target`];
                        const achieved = day[`${metric.key}_achieved`];
                        const percentage = calculatePercentage(
                          target,
                          achieved
                        );
                        const height = Math.min(100, Math.max(10, percentage));

                        let barColor = "bg-red-400";
                        if (percentage >= 100) barColor = "bg-green-500";
                        else if (percentage >= 80) barColor = "bg-blue-500";
                        else if (percentage >= 60) barColor = "bg-yellow-500";

                        return (
                          <div
                            key={index}
                            className="flex flex-col items-center flex-1"
                          >
                            <div
                              className={`w-full ${barColor} rounded-t`}
                              style={{ height: `${height}%` }}
                            ></div>
                            <div className="text-xs mt-1 text-center">
                              {new Date(day.date).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Profile section with View Performance button */}
      <div>
        {/* ...profile info... */}
        <button
          className="bg-[#D50E00] text-white px-4 py-2 rounded"
          onClick={() => handleViewPerformance(formData.date)}
        >
          View Performance
        </button>
      </div>

      {/* Performance Table for selected date */}
      {viewPerformanceData && (
        <div className="w-full md:w-1/2 max-w-md bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-[#D50E00]/20 p-4 sm:p-8 animate-slide-up transition-all duration-500 mt-6">
          <h3 className="text-lg font-bold mb-4 text-center text-[#D50E00]">
            Performance for {selectedPerformanceDate}
          </h3>
          <table className="min-w-full bg-white rounded-lg border border-[#D50E00]/10">
            <thead>
              <tr>
                <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-left">
                  Metric
                </th>
                <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                  Target
                </th>
                <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                  Achieved
                </th>
                <th className="px-2 py-2 text-[#D50E00] font-semibold border-b border-[#D50E00]/20 text-center">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric) => {
                const target = viewPerformanceData[`${metric.key}_target`];
                const achieved = viewPerformanceData[`${metric.key}_achieved`];
                const perf = getPerformance(target, achieved);
                let perfColor = "";
                if (perf === "Best") perfColor = "bg-green-100 text-green-700 font-bold";
                else if (perf === "Good") perfColor = "bg-blue-100 text-blue-700 font-semibold";
                else if (perf === "Fair") perfColor = "bg-yellow-100 text-yellow-700 font-semibold";
                else if (perf === "Poor") perfColor = "bg-red-100 text-red-700 font-semibold";
                return (
                  <tr key={metric.key}>
                    <td className="px-2 py-2 border-b border-[#D50E00]/10">
                      {metric.label}
                    </td>
                    <td className="px-2 py-2 border-b border-[#D50E00]/10 text-center">
                      {target}
                    </td>
                    <td className="px-2 py-2 border-b border-[#D50E00]/10 text-center">
                      {achieved}
                    </td>
                    <td className={`px-2 py-2 border-b border-[#D50E00]/10 text-center rounded ${perfColor}`}>
                      {perf && (
                        <>
                          {perf === "Best" && "Best Performance"}
                          {perf === "Good" && "Good Performance"}
                          {perf === "Fair" && "Fair Performance"}
                          {perf === "Poor" && "Poor Performance"}
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <button
            className="mt-4 px-4 py-2 bg-[#D50E00] text-white rounded"
            onClick={() => setViewPerformanceData(null)}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
