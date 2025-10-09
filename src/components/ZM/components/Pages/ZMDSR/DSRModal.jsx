import { motion } from "framer-motion";
import { Th, Td, Input } from "../../TableComponents";
import { calculatePercentage } from "../../../utils/helpers";
import { useState, useEffect } from "react";

export default function DSRModal({
  show,
  onClose,
  formData,
  lockedTargets,
  isLoading,
  asmList,
  metrics,
  setMetricsCount,
  onChange,
  onSubmit,
  error,
  historicalData,
  successMessage, // Add this prop
}) {
  const [dateError, setDateError] = useState("");
  const [availableDates, setAvailableDates] = useState([]);
  const [metricErrors, setMetricErrors] = useState({});
  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (formData.selectedASM && formData.date) {
      checkDuplicateDate();
    } else {
      setDateError("");
    }
  }, [formData.selectedASM, formData.date, historicalData]);

  useEffect(() => {
    if (formData.selectedASM) {
      const asmHistoricalData = historicalData.filter(
        entry => entry.asmId === formData.selectedASM
      );
      const dates = asmHistoricalData.map(entry => entry.date);
      setAvailableDates(dates);
    } else {
      setAvailableDates([]);
    }
  }, [formData.selectedASM, historicalData]);

  const checkDuplicateDate = () => {
    if (!formData.selectedASM || !formData.date) {
      setDateError("");
      return false;
    }

    const duplicate = historicalData.find(
      (entry) =>
        entry.asmId === formData.selectedASM &&
        entry.date === formData.date
    );

    if (duplicate) {
      setDateError(`Target already exists for ${formData.date}. Please select a different date.`);
      return true;
    } else {
      setDateError("");
      return false;
    }
  };

  const validateMetrics = () => {
    const errors = {};
    let hasAtLeastOne = false;
    let allFieldsFilled = true;

    metrics.forEach(metric => {
      const value = formData[`${metric.key}_target`];
      
      if (!value || value === "" || value === "0") {
        errors[metric.key] = "Required";
        allFieldsFilled = false;
      } else {
        hasAtLeastOne = true;
      }
    });

    setMetricErrors(errors);

    if (!hasAtLeastOne) {
      return { valid: false, message: "Please set at least one target value" };
    }

    if (!allFieldsFilled) {
      return { valid: false, message: "All fields must be filled with values > 0" };
    }

    return { valid: true };
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    
    onChange(e);
    setDateError("");
    setValidationError("");
  };

  const handleASMChange = (e) => {
    onChange(e);
    setDateError("");
    setValidationError("");
  };

  const handleMetricChange = (e) => {
    const { name } = e.target;
    onChange(e);
    
    const metricKey = name.replace('_target', '');
    if (metricErrors[metricKey]) {
      setMetricErrors(prev => {
        const updated = { ...prev };
        delete updated[metricKey];
        return updated;
      });
    }
    
    setValidationError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // First, check for duplicate date
    const hasDuplicate = checkDuplicateDate();
    
    // Basic validation
    if (!formData.selectedASM) {
      setValidationError("Please select an ASM");
      return;
    }

    if (!formData.date) {
      setValidationError("Please select a date");
      return;
    }

    // Validate metrics
    const validation = validateMetrics();
    if (!validation.valid) {
      setValidationError(validation.message);
      return;
    }
    
    // If duplicate exists, don't proceed to API call
    if (hasDuplicate) {
      setDateError(`Target already exists for ${formData.date}. Please select a different date.`);
      return;
    }
    
    // Clear any previous errors
    setValidationError("");
    
    try {
      await onSubmit(e);
      // Success message is now handled by parent component
    } catch (err) {
      console.error(err);
    }
  };

  // Check if button should be disabled
  const isButtonDisabled = () => {
    if (isLoading) return true;
    
    // Disable if there are validation errors or date errors
    return !!(validationError || dateError);
  };

  const selectedASMInfo = asmList.find((a) => a.id === formData.selectedASM);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 backdrop-blur-sm flex items-center justify-center z-50 p-3"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-white rounded-lg shadow-2xl w-full max-w-5xl max-h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3 flex-shrink-0">
          <div>
            <h3 className="text-base font-semibold text-gray-800">Set ASM Targets</h3>
            <p className="text-gray-600 text-sm">
              {formData.date || "Select date"} {availableDates.length > 0 && `• ${availableDates.length} existing`}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <form className="space-y-3" onSubmit={handleSubmit}>
            {/* Compact Form Fields */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleDateChange}
                  className={`w-full border rounded px-3 py-2 text-sm ${
                    dateError && formData.date ? "border-red-300 bg-red-50" : "border-gray-300"
                  }`}
                  required
                />
                {dateError && formData.date && (
                  <p className="text-red-600 text-xs mt-1 flex items-center">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    {dateError}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ASM *</label>
                <select
                  name="selectedASM"
                  value={formData.selectedASM}
                  onChange={handleASMChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  required
                >
                  <option value="">Choose...</option>
                  {asmList.map((asm) => (
                    <option key={asm.id} value={asm.id}>
                      {asm.name} - {asm.district}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Remarks</label>
                <input
                  type="text"
                  name="remarks"
                  value={formData.remarks}
                  onChange={onChange}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                  placeholder="Notes..."
                />
              </div>
            </div>

            {/* Edit Form Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded px-3 py-2 flex items-center text-sm text-blue-600">
              <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              You can edit the target values before submitting
            </div>

            {/* Success Message - Now controlled by parent */}
            {successMessage && (
              <div className="bg-green-50 border border-green-200 rounded px-3 py-2 flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {successMessage}
              </div>
            )}

            {/* Error Messages */}
            {validationError && !successMessage && (
              <div className="bg-red-50 border border-red-200 rounded px-3 py-2 flex items-center text-sm text-red-600">
                <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {validationError}
              </div>
            )}

            {dateError && !validationError && !successMessage && (
              <div className="bg-red-50 border border-red-200 rounded px-3 py-2 flex items-center text-sm text-red-600">
                <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {dateError}
              </div>
            )}

            {error && !validationError && !dateError && !successMessage && (
              <div className="bg-red-50 border border-red-200 rounded px-3 py-2 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* ASM Info */}
            {formData.selectedASM && (
              <div className="bg-red-50 border border-red-200 rounded px-3 py-2 flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                    {selectedASMInfo?.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{selectedASMInfo?.name}</p>
                    <p className="text-gray-600 text-xs">{selectedASMInfo?.district} | {selectedASMInfo?.state}</p>
                  </div>
                </div>
                {availableDates.length > 0 && (
                  <div className="text-right">
                    <span className="text-blue-700 font-medium text-xs block">
                      {availableDates.length} existing target{availableDates.length !== 1 ? 's' : ''}
                    </span>
                    <span className="text-gray-500 text-xs">
                      Dates: {availableDates.slice(0, 2).join(', ')}
                      {availableDates.length > 2 && ` +${availableDates.length - 2} more`}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Compact Metrics Table */}
            <div className="border rounded overflow-hidden">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-2.5 text-left font-semibold text-gray-700">Metric</th>
                    <th className="px-4 py-2.5 text-center font-semibold text-gray-700">Target</th>
                    <th className="px-4 py-2.5 text-center font-semibold text-gray-700">Achieved</th>
                    <th className="px-4 py-2.5 text-center font-semibold text-gray-700">Progress</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {metrics.map((metric) => {
                    const target = formData[`${metric.key}_target`];
                    const achieved = formData[`${metric.key}_achieved`];
                    const hasError = metricErrors[metric.key];
                    return (
                      <tr key={metric.key} className="hover:bg-gray-50">
                        <td className="px-4 py-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-base">{metric.icon}</span>
                            <span className="font-medium">{metric.label}</span>
                          </div>
                        </td>
                        <td className="px-4 py-2">
                          <div>
                            <input
                              type="number"
                              name={`${metric.key}_target`}
                              value={target}
                              onChange={handleMetricChange}
                              placeholder={`Enter ${metric.label}`}
                              min="0"
                              className={`w-full border rounded px-2 py-1.5 text-sm text-center ${
                                hasError ? "border-red-300 bg-red-50" : "border-gray-300"
                              }`}
                            />
                            {hasError && (
                              <p className="text-red-600 text-xs mt-1">{hasError}</p>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-2 text-center font-medium">{achieved || 0}</td>
                        <td className="px-4 py-2 text-center">
                          {target && achieved !== undefined && (
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                calculatePercentage(target, achieved) >= 80
                                  ? "bg-green-100 text-green-800"
                                  : calculatePercentage(target, achieved) >= 60
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {calculatePercentage(target, achieved)}%
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </form>
        </div>

        {/* Compact Footer */}
        <div className="flex items-center justify-between border-t border-gray-200 px-5 py-3 flex-shrink-0">
          <div className="flex items-center space-x-3 text-xs">
            <span className="px-2 py-1 rounded bg-blue-100 text-blue-800">
              Ready to Assign
            </span>
            <span className="text-gray-600">
              {setMetricsCount}/{metrics.length} metrics set
            </span>
            {(validationError || dateError || Object.keys(metricErrors).length > 0) && (
              <span className="text-red-600 flex items-center">
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Validation Required
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isButtonDisabled()}
            className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Assigning..." : "Assign Target"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}