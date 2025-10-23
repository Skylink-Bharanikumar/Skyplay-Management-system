import { motion } from "framer-motion";
import { tabContentVariants } from "./data/constants";
import { useCallback } from "react";

const AssignPartnerTab = ({
  modalAssignment,
  asms,
  partners,
  onModalAssignmentChange,
  onAssignPartner,
  onCancel
}) => {
  const handleFieldChange = useCallback((field, value) => {
    onModalAssignmentChange({
      ...modalAssignment,
      [field]: value
    });
  }, [modalAssignment, onModalAssignmentChange]);

  const handleSubmit = useCallback(() => {
    if (!modalAssignment.asm || !modalAssignment.partner) {
      alert("Please select both ASM and Partner");
      return;
    }

    const asm = asms.find((a) => a.id === modalAssignment.asm);
    const partner = partners.find((p) => p.id === modalAssignment.partner);

    const newAssignment = {
      id: `A${Date.now()}`,
      asmId: modalAssignment.asm,
      partnerId: modalAssignment.partner,
      zone: asm.zone,
      state: asm.state,
      district: asm.district,
      taluk: asm.taluk,
      asmName: asm.name,
      partnerName: partner.name,
    };

    onAssignPartner(newAssignment);
    
    // Show success message
    alert(`Partner "${partner.name}" assigned to ASM "${asm.name}" successfully!`);
  }, [modalAssignment, asms, partners, onAssignPartner]);

  const selectedASM = asms.find((asm) => asm.id === modalAssignment.asm);
  const selectedPartner = partners.find((partner) => partner.id === modalAssignment.partner);

  return (
    <motion.div
      key="assignPartner"
      variants={tabContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ASM Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Select ASM *</label>
          <select
            value={modalAssignment.asm}
            onChange={(e) => handleFieldChange("asm", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select ASM</option>
            {asms.map((asm) => (
              <option key={asm.id} value={asm.id}>
                {asm.name} - {asm.zone}, {asm.state}, {asm.district}, {asm.taluk}
              </option>
            ))}
          </select>
        </div>

        {/* Partner Selection */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Select Partner *</label>
          <select
            value={modalAssignment.partner}
            onChange={(e) => handleFieldChange("partner", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select Partner</option>
            {partners.map((partner) => (
              <option key={partner.id} value={partner.id}>
                {partner.name} - {partner.zone}, {partner.state}, {partner.district}, {partner.taluk}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Details */}
      {selectedASM && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 rounded-lg p-4"
        >
          <h4 className="font-medium text-blue-900 mb-2">Selected ASM Details:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-blue-700 font-medium">Zone:</span> {selectedASM.zone}
            </div>
            <div>
              <span className="text-blue-700 font-medium">State:</span> {selectedASM.state}
            </div>
            <div>
              <span className="text-blue-700 font-medium">District:</span> {selectedASM.district}
            </div>
            <div>
              <span className="text-blue-700 font-medium">Taluk:</span> {selectedASM.taluk}
            </div>
          </div>
        </motion.div>
      )}

      {selectedPartner && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 rounded-lg p-4"
        >
          <h4 className="font-medium text-red-900 mb-2">Selected Partner Details:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-red-700 font-medium">Zone:</span> {selectedPartner.zone}
            </div>
            <div>
              <span className="text-red-700 font-medium">State:</span> {selectedPartner.state}
            </div>
            <div>
              <span className="text-red-700 font-medium">District:</span> {selectedPartner.district}
            </div>
            <div>
              <span className="text-red-700 font-medium">Taluk:</span> {selectedPartner.taluk}
            </div>
            <div>
              <span className="text-red-700 font-medium">Category:</span>
              <span className={`ml-1 font-medium ${
                selectedPartner.category === "primary" ? "text-green-600" :
                selectedPartner.category === "secondary" ? "text-yellow-600" : "text-red-600"
              }`}>
                {selectedPartner.category.toUpperCase()}
              </span>
            </div>
          </div>
        </motion.div>
      )}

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
          disabled={!modalAssignment.asm || !modalAssignment.partner}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Assign Partner
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AssignPartnerTab;