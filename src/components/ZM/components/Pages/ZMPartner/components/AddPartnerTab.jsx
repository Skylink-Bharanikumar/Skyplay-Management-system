import { motion } from "framer-motion";
import { tabContentVariants, demoZones, demoStates, demoDistricts, demoTaluks, calculateCategory } from "./data/constants";
import { useCallback } from "react";

const AddPartnerTab = ({ newPartner, onNewPartnerChange, onAddPartner, onCancel }) => {
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    onNewPartnerChange({
      ...newPartner,
      [name]: value
    });
  }, [newPartner, onNewPartnerChange]);

  const handleSubmit = useCallback(() => {
    if (!newPartner.name || !newPartner.zone || !newPartner.state || !newPartner.district || !newPartner.taluk) {
      alert("Please fill all required fields");
      return;
    }

    const category = calculateCategory(newPartner.totalAmount, newPartner.amountPaid);
    const partner = {
      id: `P${Date.now()}`,
      name: newPartner.name,
      zone: newPartner.zone,
      state: newPartner.state,
      district: newPartner.district,
      taluk: newPartner.taluk,
      category: category,
      status: newPartner.status,
      totalAmount: parseFloat(newPartner.totalAmount) || 0,
      amountPaid: parseFloat(newPartner.amountPaid) || 0,
    };

    onAddPartner(partner);
    
    // Show success message
    alert(`Partner "${newPartner.name}" added successfully!`);
  }, [newPartner, onAddPartner]);

  const category = calculateCategory(newPartner.totalAmount, newPartner.amountPaid);

  return (
    <motion.div
      key="addPartner"
      variants={tabContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Partner Name */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Partner Name *</label>
          <input
            type="text"
            name="name"
            value={newPartner.name}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            placeholder="Enter partner name"
          />
        </div>

        {/* Zone Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Zone *</label>
          <select
            name="zone"
            value={newPartner.zone}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select Zone</option>
            {demoZones.map((zone) => (
              <option key={zone} value={zone}>{zone}</option>
            ))}
          </select>
        </div>

        {/* State Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">State *</label>
          <select
            name="state"
            value={newPartner.state}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select State</option>
            {demoStates.map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        {/* District Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">District *</label>
          <select
            name="district"
            value={newPartner.district}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!newPartner.state}
          >
            <option value="">Select District</option>
            {newPartner.state &&
              demoDistricts[newPartner.state]?.map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
          </select>
        </div>

        {/* Taluk Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Taluk *</label>
          <select
            name="taluk"
            value={newPartner.taluk}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!newPartner.district}
          >
            <option value="">Select Taluk</option>
            {newPartner.district &&
              demoTaluks[newPartner.district]?.map((taluk) => (
                <option key={taluk} value={taluk}>{taluk}</option>
              ))}
          </select>
        </div>

        {/* Status Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Status</label>
          <select
            name="status"
            value={newPartner.status}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Total Amount */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Total Amount (₹)</label>
          <input
            type="number"
            name="totalAmount"
            value={newPartner.totalAmount}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            placeholder="50000"
          />
        </div>

        {/* Amount Paid */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Amount Paid (₹)</label>
          <input
            type="number"
            name="amountPaid"
            value={newPartner.amountPaid}
            onChange={handleInputChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            placeholder="25000"
          />
        </div>

        {/* Calculated Category */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Calculated Category</label>
          <div className="border border-gray-300/80 rounded-lg px-4 py-3 bg-gray-50 text-gray-700">
            {newPartner.totalAmount && newPartner.amountPaid ? (
              <span className={`font-medium ${
                category === "primary" ? "text-green-600" :
                category === "secondary" ? "text-yellow-600" : "text-red-600"
              }`}>
                {category.toUpperCase()}
              </span>
            ) : (
              <span className="text-gray-400">Enter amounts to calculate</span>
            )}
          </div>
        </div>
      </div>

      {/* Category Explanation */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Category Rules:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-blue-800">
              <strong>Primary:</strong> Paid ≥ Total Amount
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-blue-800">
              <strong>Secondary:</strong> Paid ≥ 50% of Total
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-blue-800">
              <strong>Trial:</strong> Paid &lt; 50% of Total
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onCancel}
          className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors hover:bg-gray-50"
        >
          Cancel
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Add Partner
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AddPartnerTab;