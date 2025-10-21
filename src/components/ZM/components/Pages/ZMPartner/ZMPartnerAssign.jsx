import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.6,
      staggerChildren: 0.08,
      ease: "easeOut",
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  hover: {
    y: -2,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const textVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const tabContentVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.3, ease: "easeOut" }
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2, ease: "easeIn" }
  }
};

// Demo data
const demoZones = ["North Zone", "South Zone", "East Zone", "West Zone"];
const demoStates = ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh"];
const demoDistricts = {
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
  "Karnataka": ["Bangalore", "Mysore", "Hubli", "Mangalore"],
  "Andhra Pradesh": ["Hyderabad", "Vishakhapatnam", "Vijayawada", "Guntur"]
};
const demoTaluks = {
  "Chennai": ["Central Chennai", "North Chennai", "South Chennai", "West Chennai"],
  "Coimbatore": ["Coimbatore North", "Coimbatore South", "Coimbatore West"],
  "Bangalore": ["Bangalore North", "Bangalore South", "Bangalore East", "Bangalore West"]
};

const demoASMs = [
  // North Zone - Tamil Nadu
  { id: "ASM001", name: "Rajesh Kumar", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "Central Chennai" },
  { id: "ASM002", name: "Suresh Venkat", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "North Chennai" },
  { id: "ASM003", name: "Priya Iyer", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "South Chennai" },
  { id: "ASM004", name: "Karthik Balaji", zone: "North Zone", state: "Tamil Nadu", district: "Coimbatore", taluk: "Coimbatore North" },
  { id: "ASM005", name: "Deepa Raman", zone: "North Zone", state: "Tamil Nadu", district: "Coimbatore", taluk: "Coimbatore South" },
  { id: "ASM006", name: "Mohan Kumar", zone: "North Zone", state: "Tamil Nadu", district: "Madurai", taluk: "Madurai Central" },
  { id: "ASM007", name: "Lakshmi S", zone: "North Zone", state: "Tamil Nadu", district: "Madurai", taluk: "Madurai South" },
  { id: "ASM008", name: "Ravi Chandran", zone: "North Zone", state: "Tamil Nadu", district: "Trichy", taluk: "Trichy West" },
  { id: "ASM009", name: "Geetha R", zone: "North Zone", state: "Tamil Nadu", district: "Trichy", taluk: "Trichy East" },

  // South Zone - Kerala
  { id: "ASM010", name: "Priya Sharma", zone: "South Zone", state: "Kerala", district: "Thiruvananthapuram", taluk: "Thiruvananthapuram" },
  { id: "ASM011", name: "Anil Nair", zone: "South Zone", state: "Kerala", district: "Thiruvananthapuram", taluk: "Neyyattinkara" },
  { id: "ASM012", name: "Santhosh P", zone: "South Zone", state: "Kerala", district: "Kochi", taluk: "Kochi Central" },
  { id: "ASM013", name: "Meera Menon", zone: "South Zone", state: "Kerala", district: "Kochi", taluk: "Kochi North" },
  { id: "ASM014", name: "Rahul K", zone: "South Zone", state: "Kerala", district: "Kozhikode", taluk: "Kozhikode Central" },
  { id: "ASM015", name: "Anjali S", zone: "South Zone", state: "Kerala", district: "Kozhikode", taluk: "Kozhikode South" },
  { id: "ASM016", name: "Vikram N", zone: "South Zone", state: "Kerala", district: "Thrissur", taluk: "Thrissur Central" },
  { id: "ASM017", name: "Divya M", zone: "South Zone", state: "Kerala", district: "Thrissur", taluk: "Thrissur West" },

  // East Zone - Karnataka
  { id: "ASM018", name: "Arun Patel", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore North" },
  { id: "ASM019", name: "Nisha Reddy", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore South" },
  { id: "ASM020", name: "Praveen Kumar", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore East" },
  { id: "ASM021", name: "Swathi G", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore West" },
  { id: "ASM022", name: "Ramesh Hegde", zone: "East Zone", state: "Karnataka", district: "Mysore", taluk: "Mysore North" },
  { id: "ASM023", name: "Pooja S", zone: "East Zone", state: "Karnataka", district: "Mysore", taluk: "Mysore South" },
  { id: "ASM024", name: "Manjunath K", zone: "East Zone", state: "Karnataka", district: "Hubli", taluk: "Hubli Central" },
  { id: "ASM025", name: "Shilpa R", zone: "East Zone", state: "Karnataka", district: "Hubli", taluk: "Hubli East" },
  { id: "ASM026", name: "Vishwas M", zone: "East Zone", state: "Karnataka", district: "Mangalore", taluk: "Mangalore North" },
  { id: "ASM027", name: "Anita P", zone: "East Zone", state: "Karnataka", district: "Mangalore", taluk: "Mangalore South" },

  // West Zone - Andhra Pradesh
  { id: "ASM028", name: "Sneha Reddy", zone: "West Zone", state: "Andhra Pradesh", district: "Hyderabad", taluk: "Hyderabad Central" },
  { id: "ASM029", name: "Rajiv Verma", zone: "West Zone", state: "Andhra Pradesh", district: "Hyderabad", taluk: "Hyderabad West" },
  { id: "ASM030", name: "Kiran Kumar", zone: "West Zone", state: "Andhra Pradesh", district: "Hyderabad", taluk: "Hyderabad East" },
  { id: "ASM031", name: "Sunitha R", zone: "West Zone", state: "Andhra Pradesh", district: "Vishakhapatnam", taluk: "Vizag Central" },
  { id: "ASM032", name: "Srinivas Rao", zone: "West Zone", state: "Andhra Pradesh", district: "Vishakhapatnam", taluk: "Vizag North" },
  { id: "ASM033", name: "Madhavi L", zone: "West Zone", state: "Andhra Pradesh", district: "Vijayawada", taluk: "Vijayawada Central" },
  { id: "ASM034", name: "Pavan K", zone: "West Zone", state: "Andhra Pradesh", district: "Vijayawada", taluk: "Vijayawada West" },
  { id: "ASM035", name: "Latha S", zone: "West Zone", state: "Andhra Pradesh", district: "Guntur", taluk: "Guntur Central" },
  { id: "ASM036", name: "Harish V", zone: "West Zone", state: "Andhra Pradesh", district: "Guntur", taluk: "Guntur East" },

  // Additional ASMs for better coverage
  { id: "ASM037", name: "Aravind Joshi", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "West Chennai" },
  { id: "ASM038", name: "Bhavana R", zone: "South Zone", state: "Kerala", district: "Kochi", taluk: "Kochi South" },
  { id: "ASM039", name: "Chandan M", zone: "East Zone", state: "Karnataka", district: "Mysore", taluk: "Mysore West" },
  { id: "ASM040", name: "Dinesh P", zone: "West Zone", state: "Andhra Pradesh", district: "Vishakhapatnam", taluk: "Vizag South" }
];

const demoPartners = [
  { id: "P001", name: "Tech Solutions Inc", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "Central Chennai", category: "primary", status: "active", totalAmount: 50000, amountPaid: 50000 },
  { id: "P002", name: "Global Enterprises", zone: "South Zone", state: "Kerala", district: "Thiruvananthapuram", taluk: "Thiruvananthapuram", category: "secondary", status: "active", totalAmount: 50000, amountPaid: 25000 },
  { id: "P003", name: "Innovate Corp", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore North", category: "primary", status: "active", totalAmount: 50000, amountPaid: 50000 },
  { id: "P004", name: "Future Systems", zone: "West Zone", state: "Andhra Pradesh", district: "Hyderabad", taluk: "Hyderabad Central", category: "trial", status: "active", totalAmount: 50000, amountPaid: 10000 },
  { id: "P005", name: "Smart Solutions", zone: "North Zone", state: "Tamil Nadu", district: "Coimbatore", taluk: "Coimbatore North", category: "secondary", status: "active", totalAmount: 50000, amountPaid: 25000 }
];

const demoAssignments = [
  { id: "A001", asmId: "ASM001", partnerId: "P001", zone: "North Zone", state: "Tamil Nadu", district: "Chennai", taluk: "Central Chennai", asmName: "Rajesh Kumar", partnerName: "Tech Solutions Inc" },
  { id: "A002", asmId: "ASM003", partnerId: "P003", zone: "East Zone", state: "Karnataka", district: "Bangalore", taluk: "Bangalore North", asmName: "Arun Patel", partnerName: "Innovate Corp" }
];

const ZMPatnerAssign = () => {
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedTaluk, setSelectedTaluk] = useState("");
  const [selectedASM, setSelectedASM] = useState("");
  const [selectedPartner, setSelectedPartner] = useState("");
  const [assignments, setAssignments] = useState(demoAssignments);
  const [partners, setPartners] = useState(demoPartners);
  const [asms, setASMs] = useState(demoASMs);
  const [filterZone, setFilterZone] = useState("");
  const [filterState, setFilterState] = useState("");
  const [filterDistrict, setFilterDistrict] = useState("");
  const [filterTaluk, setFilterTaluk] = useState("");
  const [filterASM, setFilterASM] = useState("");
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showMainModal, setShowMainModal] = useState(false);
  const [activeTab, setActiveTab] = useState("addPartner"); // "addPartner" or "assignPartner"
  
  // New partner form state
  const [newPartner, setNewPartner] = useState({
    name: "",
    zone: "",
    state: "",
    district: "",
    taluk: "",
    status: "active",
    totalAmount: "",
    amountPaid: ""
  });

  // Assignment form state for modal
  const [modalAssignment, setModalAssignment] = useState({
    zone: "",
    state: "",
    district: "",
    taluk: "",
    asm: "",
    partner: ""
  });

  // Calculate category based on payment
  const calculateCategory = (totalAmount, amountPaid) => {
    if (!totalAmount || !amountPaid) return "trial";
    
    const total = parseFloat(totalAmount);
    const paid = parseFloat(amountPaid);
    
    if (paid >= total) return "primary";
    if (paid >= total * 0.5) return "secondary";
    return "trial";
  };

  // Handle new partner input change
  const handleNewPartnerChange = (e) => {
    const { name, value } = e.target;
    setNewPartner(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle modal assignment form change
  const handleModalAssignmentChange = (field, value) => {
    setModalAssignment(prev => ({
      ...prev,
      [field]: value
    }));

    // Reset dependent fields when parent field changes
    if (field === "zone") {
      setModalAssignment(prev => ({ ...prev, state: "", district: "", taluk: "", asm: "", partner: "" }));
    }
    if (field === "state") {
      setModalAssignment(prev => ({ ...prev, district: "", taluk: "", asm: "", partner: "" }));
    }
    if (field === "district") {
      setModalAssignment(prev => ({ ...prev, taluk: "", asm: "", partner: "" }));
    }
    if (field === "taluk") {
      setModalAssignment(prev => ({ ...prev, asm: "", partner: "" }));
    }
  };

  // Add new partner
  const handleAddPartner = () => {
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
      amountPaid: parseFloat(newPartner.amountPaid) || 0
    };

    setPartners([...partners, partner]);
    setNewPartner({
      name: "",
      zone: "",
      state: "",
      district: "",
      taluk: "",
      status: "active",
      totalAmount: "",
      amountPaid: ""
    });
    
    // Switch to assign partner tab after adding
    setActiveTab("assignPartner");
  };

  // Filter ASMs based on location selection
  const filteredASMs = asms.filter(asm => 
    (!modalAssignment.zone || asm.zone === modalAssignment.zone) &&
    (!modalAssignment.state || asm.state === modalAssignment.state) &&
    (!modalAssignment.district || asm.district === modalAssignment.district) &&
    (!modalAssignment.taluk || asm.taluk === modalAssignment.taluk)
  );

  // Filter partners based on location selection
  const filteredPartners = partners.filter(partner =>
    (!modalAssignment.zone || partner.zone === modalAssignment.zone) &&
    (!modalAssignment.state || partner.state === modalAssignment.state) &&
    (!modalAssignment.district || partner.district === modalAssignment.district) &&
    (!modalAssignment.taluk || partner.taluk === modalAssignment.taluk)
  );

  // Filter assignments for display
  const filteredAssignments = assignments.filter(assignment =>
    (!filterZone || assignment.zone === filterZone) &&
    (!filterState || assignment.state === filterState) &&
    (!filterDistrict || assignment.district === filterDistrict) &&
    (!filterTaluk || assignment.taluk === filterTaluk) &&
    (!filterASM || assignment.asmId === filterASM)
  );

  const handleAssignPartner = () => {
    if (!modalAssignment.asm || !modalAssignment.partner) {
      alert("Please select both ASM and Partner");
      return;
    }

    const asm = asms.find(a => a.id === modalAssignment.asm);
    const partner = partners.find(p => p.id === modalAssignment.partner);

    const newAssignment = {
      id: `A${Date.now()}`,
      asmId: modalAssignment.asm,
      partnerId: modalAssignment.partner,
      zone: asm.zone,
      state: asm.state,
      district: asm.district,
      taluk: asm.taluk,
      asmName: asm.name,
      partnerName: partner.name
    };

    setAssignments([...assignments, newAssignment]);
    resetModalAssignmentForm();
    setShowMainModal(false);
  };

  const handleEditAssignment = (assignment) => {
    setEditingAssignment(assignment);
    setSelectedZone(assignment.zone);
    setSelectedState(assignment.state);
    setSelectedDistrict(assignment.district);
    setSelectedTaluk(assignment.taluk);
    setSelectedASM(assignment.asmId);
    setSelectedPartner(assignment.partnerId);
    setShowAssignmentModal(true);
  };

  const handleUpdateAssignment = () => {
    if (!selectedASM || !selectedPartner) {
      alert("Please select both ASM and Partner");
      return;
    }

    const asm = asms.find(a => a.id === selectedASM);
    const partner = partners.find(p => p.id === selectedPartner);

    const updatedAssignment = {
      ...editingAssignment,
      asmId: selectedASM,
      partnerId: selectedPartner,
      zone: asm.zone,
      state: asm.state,
      district: asm.district,
      taluk: asm.taluk,
      asmName: asm.name,
      partnerName: partner.name
    };

    setAssignments(assignments.map(a => a.id === editingAssignment.id ? updatedAssignment : a));
    setEditingAssignment(null);
    setShowAssignmentModal(false);
    resetForm();
  };

  const handleDeleteAssignment = (assignmentId) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      setAssignments(assignments.filter(a => a.id !== assignmentId));
    }
  };

  const resetForm = () => {
    setSelectedZone("");
    setSelectedState("");
    setSelectedDistrict("");
    setSelectedTaluk("");
    setSelectedASM("");
    setSelectedPartner("");
  };

  const resetModalAssignmentForm = () => {
    setModalAssignment({
      zone: "",
      state: "",
      district: "",
      taluk: "",
      asm: "",
      partner: ""
    });
  };

  const resetFilters = () => {
    setFilterZone("");
    setFilterState("");
    setFilterDistrict("");
    setFilterTaluk("");
    setFilterASM("");
  };

  const openMainModal = (tab = "addPartner") => {
    setActiveTab(tab);
    setShowMainModal(true);
  };

  // Tab content components to maintain consistent layout
  const AddPartnerTab = () => (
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
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Partner Name *</label>
          <input
            type="text"
            name="name"
            value={newPartner.name}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
            placeholder="Enter partner name"
          />
        </motion.div>

        {/* Zone Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Zone *</label>
          <select
            name="zone"
            value={newPartner.zone}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select Zone</option>
            {demoZones.map(zone => (
              <option key={zone} value={zone}>{zone}</option>
            ))}
          </select>
        </motion.div>

        {/* State Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">State *</label>
          <select
            name="state"
            value={newPartner.state}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select State</option>
            {demoStates.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </motion.div>

        {/* District Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">District *</label>
          <select
            name="district"
            value={newPartner.district}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
            disabled={!newPartner.state}
          >
            <option value="">Select District</option>
            {newPartner.state && demoDistricts[newPartner.state]?.map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </motion.div>

        {/* Taluk Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Taluk *</label>
          <select
            name="taluk"
            value={newPartner.taluk}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
            disabled={!newPartner.district}
          >
            <option value="">Select Taluk</option>
            {newPartner.district && demoTaluks[newPartner.district]?.map(taluk => (
              <option key={taluk} value={taluk}>{taluk}</option>
            ))}
          </select>
        </motion.div>

        {/* Status Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Status</label>
          <select
            name="status"
            value={newPartner.status}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </motion.div>

        {/* Total Amount */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Total Amount (₹)</label>
          <input
            type="number"
            name="totalAmount"
            value={newPartner.totalAmount}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
            placeholder="50000"
          />
        </motion.div>

        {/* Amount Paid */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Amount Paid (₹)</label>
          <input
            type="number"
            name="amountPaid"
            value={newPartner.amountPaid}
            onChange={handleNewPartnerChange}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-gray-900 shadow-xs"
            placeholder="25000"
          />
        </motion.div>

        {/* Calculated Category */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Calculated Category</label>
          <div className="border border-gray-300/80 rounded-lg px-4 py-3 bg-gray-50 text-gray-700">
            {newPartner.totalAmount && newPartner.amountPaid ? (
              <span className={`font-medium ${
                calculateCategory(newPartner.totalAmount, newPartner.amountPaid) === 'primary' ? 'text-green-600' :
                calculateCategory(newPartner.totalAmount, newPartner.amountPaid) === 'secondary' ? 'text-yellow-600' :
                'text-red-600'
              }`}>
                {calculateCategory(newPartner.totalAmount, newPartner.amountPaid).toUpperCase()}
              </span>
            ) : (
              <span className="text-gray-400">Enter amounts to calculate</span>
            )}
          </div>
        </motion.div>
      </div>

      {/* Category Explanation */}
      <motion.div variants={itemVariants} className="bg-blue-50 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Category Rules:</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-blue-800"><strong>Primary:</strong> Paid ≥ Total Amount</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-blue-800"><strong>Secondary:</strong> Paid ≥ 50% of Total</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-blue-800"><strong>Trial:</strong> Paid &lt; 50% of Total</span>
          </div>
        </div>
      </motion.div>

      <div className="flex gap-4 pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowMainModal(false)}
          className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors hover:bg-gray-50"
        >
          Cancel
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddPartner}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
        >
          Add Partner
        </motion.button>
      </div>
    </motion.div>
  );

  const AssignPartnerTab = () => (
    <motion.div
      key="assignPartner"
      variants={tabContentVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Zone Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Zone</label>
          <select
            value={modalAssignment.zone}
            onChange={(e) => handleModalAssignmentChange("zone", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select Zone</option>
            {demoZones.map(zone => (
              <option key={zone} value={zone}>{zone}</option>
            ))}
          </select>
        </motion.div>

        {/* State Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">State</label>
          <select
            value={modalAssignment.state}
            onChange={(e) => handleModalAssignmentChange("state", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
          >
            <option value="">Select State</option>
            {demoStates.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </motion.div>

        {/* District Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">District</label>
          <select
            value={modalAssignment.district}
            onChange={(e) => handleModalAssignmentChange("district", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!modalAssignment.state}
          >
            <option value="">Select District</option>
            {modalAssignment.state && demoDistricts[modalAssignment.state]?.map(district => (
              <option key={district} value={district}>{district}</option>
            ))}
          </select>
        </motion.div>

        {/* Taluk Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Taluk</label>
          <select
            value={modalAssignment.taluk}
            onChange={(e) => handleModalAssignmentChange("taluk", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!modalAssignment.district}
          >
            <option value="">Select Taluk</option>
            {modalAssignment.district && demoTaluks[modalAssignment.district]?.map(taluk => (
              <option key={taluk} value={taluk}>{taluk}</option>
            ))}
          </select>
        </motion.div>

        {/* ASM Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">ASM</label>
          <select
            value={modalAssignment.asm}
            onChange={(e) => handleModalAssignmentChange("asm", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!modalAssignment.taluk}
          >
            <option value="">Select ASM</option>
            {filteredASMs.map(asm => (
              <option key={asm.id} value={asm.id}>{asm.name}</option>
            ))}
          </select>
        </motion.div>

        {/* Partner Selection */}
        <motion.div variants={itemVariants} className="flex flex-col">
          <label className="text-gray-700 font-medium mb-3 text-sm">Partner</label>
          <select
            value={modalAssignment.partner}
            onChange={(e) => handleModalAssignmentChange("partner", e.target.value)}
            className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
            disabled={!modalAssignment.taluk}
          >
            <option value="">Select Partner</option>
            {filteredPartners.map(partner => (
              <option key={partner.id} value={partner.id}>{partner.name}</option>
            ))}
          </select>
        </motion.div>
      </div>

      <div className="flex gap-4 pt-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowMainModal(false)}
          className="flex-1 border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors hover:bg-gray-50"
        >
          Cancel
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAssignPartner}
          disabled={!modalAssignment.asm || !modalAssignment.partner}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Assign Partner
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gray-50/30">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="bg-white rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden max-w-10xl mx-auto"
      >
        {/* Header Section */}
        <div className="bg-gradient-to-r from-white to-gray-50/70 border-b border-gray-100/60 px-8 py-8 mt-4">
          <motion.div variants={textVariants} className="flex items-center justify-between">
            <div>
              <motion.h1
                className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                Partner{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-500 relative">
                  Management
                  <motion.span
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </span>
              </motion.h1>
              <p className="text-gray-600 font-light">
                Manage partners and assign them to ASMs based on geographical locations
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openMainModal("addPartner")}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <span>+</span>
              Manage Partners
            </motion.button>
          </motion.div>
        </div>

        {/* ASM Partner List */}
        <motion.div variants={itemVariants} className="p-8">
          <motion.div variants={textVariants} className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-700 rounded-full"></div>
              <h2 className="text-xl font-semibold text-gray-900">ASM to Partner Mapping List </h2>
            </div>
            <div className="flex gap-3">
              {/* <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openMainModal("assignPartner")}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Assign Partner
              </motion.button> */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-900 transition-colors border border-gray-300 px-4 py-2 rounded-lg"
              >
                Reset Filters
              </motion.button>
            </div>
          </motion.div>

          {/* Filters */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 p-4 bg-gray-50 rounded-lg"
          >
            <motion.div variants={itemVariants} className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2 text-sm">Filter by Zone</label>
              <select
                value={filterZone}
                onChange={(e) => setFilterZone(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
              >
                <option value="">All Zones</option>
                {demoZones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2 text-sm">Filter by State</label>
              <select
                value={filterState}
                onChange={(e) => setFilterState(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
              >
                <option value="">All States</option>
                {demoStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2 text-sm">Filter by District</label>
              <select
                value={filterDistrict}
                onChange={(e) => setFilterDistrict(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
              >
                <option value="">All Districts</option>
                {filterState && demoDistricts[filterState]?.map(district => (
                  <option key={district} value={district}>{district}</option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2 text-sm">Filter by Taluk</label>
              <select
                value={filterTaluk}
                onChange={(e) => setFilterTaluk(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
              >
                <option value="">All Taluks</option>
                {filterDistrict && demoTaluks[filterDistrict]?.map(taluk => (
                  <option key={taluk} value={taluk}>{taluk}</option>
                ))}
              </select>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col">
              <label className="text-gray-700 font-medium mb-2 text-sm">Filter by ASM</label>
              <select
                value={filterASM}
                onChange={(e) => setFilterASM(e.target.value)}
                className="border border-gray-300/80 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 text-sm"
              >
                <option value="">All ASMs</option>
                {asms.map(asm => (
                  <option key={asm.id} value={asm.id}>{asm.name}</option>
                ))}
              </select>
            </motion.div>
          </motion.div>

          {/* Assignments Table */}
          {filteredAssignments.length === 0 ? (
            <motion.div
              variants={textVariants}
              className="text-center py-16 bg-gray-50/30 rounded-2xl border border-gray-200/50"
            >
              <div className="text-5xl mb-4 opacity-40">👥</div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                No Assignments Found
              </h3>
              <p className="text-gray-500 max-w-sm mx-auto">
                No partner assignments match your current filters.
              </p>
            </motion.div>
          ) : (
            <motion.div
              layout
              className="bg-white rounded-xl border border-gray-200/60 overflow-hidden shadow-xs"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/80 border-b border-gray-200/60">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ASM Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Partner Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Zone</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">State</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">District</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Taluk</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200/60">
                    {filteredAssignments.map((assignment, index) => (
                      <motion.tr
                        key={assignment.id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        transition={{ delay: index * 0.1 }}
                        className="hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-gray-900">{assignment.asmName}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{assignment.partnerName}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{assignment.zone}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{assignment.state}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{assignment.district}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{assignment.taluk}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleEditAssignment(assignment)}
                              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                              Edit
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleDeleteAssignment(assignment.id)}
                              className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                              Delete
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Main Modal - Combined Add Partner and Assign Partner */}
      <AnimatePresence>
        {showMainModal && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm bg-black/20"
          >
            <motion.div
              variants={modalVariants}
              className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-6xl border border-gray-200/80 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  Partner Management
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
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
                      amountPaid: ""
                    });
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </motion.button>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 mb-6">
                <button
                  onClick={() => setActiveTab("addPartner")}
                  className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === "addPartner"
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Add New Partner
                </button>
                <button
                  onClick={() => setActiveTab("assignPartner")}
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
                  {activeTab === "addPartner" && <AddPartnerTab key="addPartner" />}
                  {activeTab === "assignPartner" && <AssignPartnerTab key="assignPartner" />}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Assignment Modal */}
      <AnimatePresence>
        {showAssignmentModal && (
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm bg-black/20"
          >
            <motion.div
              variants={modalVariants}
              className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-4xl border border-gray-200/80"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Edit Assignment
                </h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setShowAssignmentModal(false);
                    setEditingAssignment(null);
                    resetForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </motion.button>
              </div>

              <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6"
              >
                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">Zone</label>
                  <select
                    value={selectedZone}
                    onChange={(e) => setSelectedZone(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select Zone</option>
                    {demoZones.map(zone => (
                      <option key={zone} value={zone}>{zone}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">State</label>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select State</option>
                    {demoStates.map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">District</label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select District</option>
                    {selectedState && demoDistricts[selectedState]?.map(district => (
                      <option key={district} value={district}>{district}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">Taluk</label>
                  <select
                    value={selectedTaluk}
                    onChange={(e) => setSelectedTaluk(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select Taluk</option>
                    {selectedDistrict && demoTaluks[selectedDistrict]?.map(taluk => (
                      <option key={taluk} value={taluk}>{taluk}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">ASM</label>
                  <select
                    value={selectedASM}
                    onChange={(e) => setSelectedASM(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select ASM</option>
                    {asms.filter(asm => 
                      asm.zone === selectedZone && 
                      asm.state === selectedState && 
                      asm.district === selectedDistrict && 
                      asm.taluk === selectedTaluk
                    ).map(asm => (
                      <option key={asm.id} value={asm.id}>{asm.name}</option>
                    ))}
                  </select>
                </motion.div>

                <motion.div variants={itemVariants} className="flex flex-col">
                  <label className="text-gray-700 font-medium mb-3 text-sm">Partner</label>
                  <select
                    value={selectedPartner}
                    onChange={(e) => setSelectedPartner(e.target.value)}
                    className="border border-gray-300/80 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-gray-900 shadow-xs"
                  >
                    <option value="">Select Partner</option>
                    {partners.filter(partner =>
                      partner.zone === selectedZone && 
                      partner.state === selectedState && 
                      partner.district === selectedDistrict && 
                      partner.taluk === selectedTaluk
                    ).map(partner => (
                      <option key={partner.id} value={partner.id}>{partner.name}</option>
                    ))}
                  </select>
                </motion.div>
              </motion.div>

              <div className="flex gap-3 mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowAssignmentModal(false);
                    setEditingAssignment(null);
                    resetForm();
                  }}
                  className="flex-1 border border-gray-300 text-gray-700 px-4 py-3 rounded-lg font-medium transition-colors hover:bg-gray-50"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpdateAssignment}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg font-medium transition-colors"
                >
                  Update Assignment
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ZMPatnerAssign;