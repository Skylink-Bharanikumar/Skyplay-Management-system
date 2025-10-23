import { motion, AnimatePresence } from "framer-motion";
import { modalVariants, overlayVariants, demoZones, demoStates, demoDistricts, demoTaluks } from "./data/constants";

const EditAssignmentModal = ({
  show,
  editingAssignment,
  selectedZone,
  selectedState,
  selectedDistrict,
  selectedTaluk,
  selectedASM,
  selectedPartner,
  asms,
  partners,
  onClose,
  onZoneChange,
  onStateChange,
  onDistrictChange,
  onTalukChange,
  onASMChange,
  onPartnerChange,
  onUpdateAssignment
}) => {
  if (!show) return null;

  const handleSubmit = () => {
    if (!selectedASM || !selectedPartner) {
      alert("Please select both ASM and Partner");
      return;
    }

    const asm = asms.find((a) => a.id === selectedASM);
    const partner = partners.find((p) => p.id === selectedPartner);

    const updatedAssignment = {
      ...editingAssignment,
      asmId: selectedASM,
      partnerId: selectedPartner,
      zone: asm.zone,
      state: asm.state,
      district: asm.district,
      taluk: asm.taluk,
      asmName: asm.name,
      partnerName: partner.name,
    };

    onUpdateAssignment(updatedAssignment);
  };

  return (
    <AnimatePresence>
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm bg-black/20"
        onClick={onClose}
      >
        <motion.div
          variants={modalVariants}
          className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-4xl border border-gray-200/80"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Edit Assignment</h2>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">Zone</label>
              <select
                value={selectedZone}
                onChange={(e) => onZoneChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select Zone</option>
                {demoZones.map((zone) => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">State</label>
              <select
                value={selectedState}
                onChange={(e) => onStateChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select State</option>
                {demoStates.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">District</label>
              <select
                value={selectedDistrict}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select District</option>
                {selectedState &&
                  demoDistricts[selectedState]?.map((district) => (
                    <option key={district} value={district}>{district}</option>
                  ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">Taluk</label>
              <select
                value={selectedTaluk}
                onChange={(e) => onTalukChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select Taluk</option>
                {selectedDistrict &&
                  demoTaluks[selectedDistrict]?.map((taluk) => (
                    <option key={taluk} value={taluk}>{taluk}</option>
                  ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">ASM</label>
              <select
                value={selectedASM}
                onChange={(e) => onASMChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select ASM</option>
                {asms
                  .filter(
                    (asm) =>
                      asm.zone === selectedZone &&
                      asm.state === selectedState &&
                      asm.district === selectedDistrict &&
                      asm.taluk === selectedTaluk
                  )
                  .map((asm) => (
                    <option key={asm.id} value={asm.id}>{asm.name}</option>
                  ))}
              </select>
            </div>

            <div className="flex flex-col">
              <label className="text-gray-700 font-medium mb-3 text-sm">Partner</label>
              <select
                value={selectedPartner}
                onChange={(e) => onPartnerChange(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
              >
                <option value="">Select Partner</option>
                {partners
                  .filter(
                    (partner) =>
                      partner.zone === selectedZone &&
                      partner.state === selectedState &&
                      partner.district === selectedDistrict &&
                      partner.taluk === selectedTaluk
                  )
                  .map((partner) => (
                    <option key={partner.id} value={partner.id}>{partner.name}</option>
                  ))}
              </select>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onClose}
              className="flex-1 border border-gray-300 text-gray-700 px-4 py-3 rounded-lg font-medium transition-colors hover:bg-gray-50"
            >
              Cancel
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition-colors"
            >
              Update Assignment
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EditAssignmentModal;