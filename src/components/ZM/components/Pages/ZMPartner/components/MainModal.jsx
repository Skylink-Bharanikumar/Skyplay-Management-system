import { motion, AnimatePresence } from "framer-motion";
import { modalVariants, overlayVariants, tabContentVariants } from "./data/constants";
import AddPartnerTab from "./AddPartnerTab";
import AssignPartnerTab from "./AssignPartnerTab";

const MainModal = ({
  show,
  activeTab,
  newPartner,
  modalAssignment,
  asms,
  partners,
  onClose,
  onTabChange,
  onNewPartnerChange,
  onModalAssignmentChange,
  onAddPartner,
  onAssignPartner
}) => {
  if (!show) return null;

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
          className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-6xl border border-gray-200/80 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Partner Management</h2>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              ✕
            </motion.button>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              onClick={() => onTabChange("addPartner")}
              className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === "addPartner"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Add New Partner
            </button>
            <button
              onClick={() => onTabChange("assignPartner")}
              className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
                activeTab === "assignPartner"
                  ? "border-red-500 text-red-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Assign Partner to ASM
            </button>
          </div>

          {/* Tab Content */}
          <div className="min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === "addPartner" && (
                <AddPartnerTab
                  key="addPartner"
                  newPartner={newPartner}
                  onNewPartnerChange={onNewPartnerChange}
                  onAddPartner={onAddPartner}
                  onCancel={onClose}
                />
              )}
              {activeTab === "assignPartner" && (
                <AssignPartnerTab
                  key="assignPartner"
                  modalAssignment={modalAssignment}
                  asms={asms}
                  partners={partners}
                  onModalAssignmentChange={onModalAssignmentChange}
                  onAssignPartner={onAssignPartner}
                  onCancel={onClose}
                />
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default MainModal;