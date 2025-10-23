import { useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header";
import Filters from "./components/Filters";
import AssignmentsTable from "./components/AssignmentsTable";
import MainModal from "./components/MainModal";
import EditAssignmentModal from "./components/EditAssignmentModal";
import { 
  containerVariants, 
  demoZones, 
  demoStates, 
  demoDistricts, 
  demoTaluks,
  demoASMs,
  demoPartners,
  demoAssignments 
} from "./components/data/constants";

// localStorage keys
const STORAGE_KEYS = {
  PARTNERS: 'zm_partners',
  ASSIGNMENTS: 'zm_assignments'
};

const ZMPatnerAssign = () => {
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedTaluk, setSelectedTaluk] = useState("");
  const [selectedASM, setSelectedASM] = useState("");
  const [selectedPartner, setSelectedPartner] = useState("");
  const [assignments, setAssignments] = useState([]);
  const [partners, setPartners] = useState([]);
  const [asms, setASMs] = useState(demoASMs);
  const [filterZone, setFilterZone] = useState("");
  const [filterState, setFilterState] = useState("");
  const [filterDistrict, setFilterDistrict] = useState("");
  const [filterTaluk, setFilterTaluk] = useState("");
  const [filterASM, setFilterASM] = useState("");
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showMainModal, setShowMainModal] = useState(false);
  const [activeTab, setActiveTab] = useState("addPartner");

  // Initialize data
  useEffect(() => {
    const storedPartners = localStorage.getItem(STORAGE_KEYS.PARTNERS);
    const storedAssignments = localStorage.getItem(STORAGE_KEYS.ASSIGNMENTS);

    if (storedPartners) setPartners(JSON.parse(storedPartners));
    else {
      setPartners(demoPartners);
      localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(demoPartners));
    }

    if (storedAssignments) setAssignments(JSON.parse(storedAssignments));
    else {
      setAssignments(demoAssignments);
      localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(demoAssignments));
    }
  }, []);

  // Save changes
  useEffect(() => {
    if (partners.length > 0) localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    if (assignments.length > 0) localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(assignments));
  }, [assignments]);

  // New partner form state
  const [newPartner, setNewPartner] = useState({
    name: "",
    zone: "",
    state: "",
    district: "",
    taluk: "",
    status: "active",
    totalAmount: "",
    amountPaid: "",
  });

  const [modalAssignment, setModalAssignment] = useState({ asm: "", partner: "" });

  const resetForm = useCallback(() => {
    setSelectedZone("");
    setSelectedState("");
    setSelectedDistrict("");
    setSelectedTaluk("");
    setSelectedASM("");
    setSelectedPartner("");
  }, []);

  const resetModalAssignmentForm = useCallback(() => {
    setModalAssignment({ asm: "", partner: "" });
  }, []);

  const resetFilters = useCallback(() => {
    setFilterZone("");
    setFilterState("");
    setFilterDistrict("");
    setFilterTaluk("");
    setFilterASM("");
  }, []);

  const openMainModal = useCallback((tab = "addPartner") => {
    setActiveTab(tab);
    setShowMainModal(true);
  }, []);

  const handleAddPartner = useCallback((partner) => setPartners((prev) => [...prev, partner]), []);

  const handleAssignPartner = useCallback((assignment) => {
    setAssignments((prev) => [...prev, assignment]);
    resetModalAssignmentForm();
    setShowMainModal(false);
  }, [resetModalAssignmentForm]);

  const handleEditAssignment = useCallback((assignment) => {
    setEditingAssignment(assignment);
    setSelectedZone(assignment.zone);
    setSelectedState(assignment.state);
    setSelectedDistrict(assignment.district);
    setSelectedTaluk(assignment.taluk);
    setSelectedASM(assignment.asmId);
    setSelectedPartner(assignment.partnerId);
    setShowAssignmentModal(true);
  }, []);

  const handleUpdateAssignment = useCallback((updatedAssignment) => {
    setAssignments((prev) => prev.map((a) => a.id === editingAssignment.id ? updatedAssignment : a));
    setEditingAssignment(null);
    setShowAssignmentModal(false);
    resetForm();
  }, [editingAssignment, resetForm]);

  const handleDeleteAssignment = useCallback((assignmentId) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
    }
  }, []);

  // const handleResetToDemoData = useCallback(() => {
  //   if (window.confirm("Reset all data to demo data?")) {
  //     setPartners(demoPartners);
  //     setAssignments(demoAssignments);
  //     localStorage.setItem(STORAGE_KEYS.PARTNERS, JSON.stringify(demoPartners));
  //     localStorage.setItem(STORAGE_KEYS.ASSIGNMENTS, JSON.stringify(demoAssignments));
  //   }
  // }, []);

  return (
    <div className="min-h-screen bg-gray-50/30 p-4 sm:p-6 md:p-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="bg-white rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden max-w-full mx-auto"
      >
        <Header onOpenMainModal={openMainModal} />
        
        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4 sm:gap-0">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-700 rounded-full"></div>
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                ASM to Partner Mapping List
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {/* <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleResetToDemoData}
                className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors border border-gray-300 px-3 py-2 rounded-lg"
              >
                Reset to Demo Data
              </motion.button> */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={resetFilters}
                className="text-sm sm:text-base text-gray-600 hover:text-gray-900 transition-colors border border-gray-300 px-3 py-2 rounded-lg"
              >
                Reset Filters
              </motion.button>
            </div>
          </div>

          <Filters
            filterZone={filterZone}
            setFilterZone={setFilterZone}
            filterState={filterState}
            setFilterState={setFilterState}
            filterDistrict={filterDistrict}
            setFilterDistrict={setFilterDistrict}
            filterTaluk={filterTaluk}
            setFilterTaluk={setFilterTaluk}
            filterASM={filterASM}
            setFilterASM={setFilterASM}
            asms={asms}
          />

          <div className="overflow-x-auto mt-4">
            <AssignmentsTable
              assignments={assignments}
              filterZone={filterZone}
              filterState={filterState}
              filterDistrict={filterDistrict}
              filterTaluk={filterTaluk}
              filterASM={filterASM}
              onEditAssignment={handleEditAssignment}
              onDeleteAssignment={handleDeleteAssignment}
            />
          </div>
        </div>
      </motion.div>

      <MainModal
        show={showMainModal}
        activeTab={activeTab}
        newPartner={newPartner}
        modalAssignment={modalAssignment}
        asms={asms}
        partners={partners}
        onClose={() => {
          setShowMainModal(false);
          resetModalAssignmentForm();
          setNewPartner({
            name: "",
            zone: "",
            state: "",
            district: "",
            taluk: "",
            status: "active",
            totalAmount: "",
            amountPaid: "",
          });
        }}
        onTabChange={setActiveTab}
        onNewPartnerChange={setNewPartner}
        onModalAssignmentChange={setModalAssignment}
        onAddPartner={handleAddPartner}
        onAssignPartner={handleAssignPartner}
      />

      <EditAssignmentModal
        show={showAssignmentModal}
        editingAssignment={editingAssignment}
        selectedZone={selectedZone}
        selectedState={selectedState}
        selectedDistrict={selectedDistrict}
        selectedTaluk={selectedTaluk}
        selectedASM={selectedASM}
        selectedPartner={selectedPartner}
        asms={asms}
        partners={partners}
        onClose={() => {
          setShowAssignmentModal(false);
          setEditingAssignment(null);
          resetForm();
        }}
        onZoneChange={setSelectedZone}
        onStateChange={setSelectedState}
        onDistrictChange={setSelectedDistrict}
        onTalukChange={setSelectedTaluk}
        onASMChange={setSelectedASM}
        onPartnerChange={setSelectedPartner}
        onUpdateAssignment={handleUpdateAssignment}
      />
    </div>
  );
};

export default ZMPatnerAssign;
