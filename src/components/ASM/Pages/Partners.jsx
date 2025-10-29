import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";

// Enhanced Neomorphic Card Component
const NeoCard = ({ children, className = "", hover = true, ...props }) => (
  <motion.div
    className={`
      bg-white rounded-3xl border border-gray-100 
      shadow-neo-light hover:shadow-neo-medium
      transition-all duration-300 backdrop-blur-sm
      ${hover ? 'hover:-translate-y-1' : ''}
      ${className}
    `}
    whileHover={hover ? { y: -2 } : {}}
    {...props}
  >
    {children}
  </motion.div>
);

// Enhanced Dropdown Component
const EnhancedDropdown = ({ value, onChange, options, className = "" }) => (
  <div className={`relative ${className}`}>
    <select
      value={value}
      onChange={onChange}
      className="
        w-full bg-white border-2 border-gray-200 
        rounded-2xl px-4 py-3 pr-10
        text-gray-700 font-medium
        focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20
        transition-all duration-300
        appearance-none cursor-pointer
        shadow-neo-light hover:shadow-neo-medium
      "
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  </div>
);

// Enhanced Date Input Component
const EnhancedDateInput = ({ value, onChange, className = "" }) => (
  <div className={`relative ${className}`}>
    <input
      type="date"
      value={value}
      onChange={onChange}
      className="
        w-full bg-white border-2 border-gray-200 
        rounded-2xl px-4 py-3
        text-gray-700 font-medium
        focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20
        transition-all duration-300
        shadow-neo-light hover:shadow-neo-medium
        [&::-webkit-calendar-picker-indicator]:bg-red-500 
        [&::-webkit-calendar-picker-indicator]:rounded-lg
        [&::-webkit-calendar-picker-indicator]:p-1
        [&::-webkit-calendar-picker-indicator]:cursor-pointer
      "
    />
  </div>
);

// Enhanced Input Component
const EnhancedInput = ({ value, onChange, placeholder, type = "text", className = "" }) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`
      w-full bg-white border-2 border-gray-200 
      rounded-2xl px-4 py-3
      text-gray-700 font-medium
      focus:outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/20
      transition-all duration-300
      shadow-neo-light hover:shadow-neo-medium
      ${className}
    `}
  />
);

// Enhanced KPI Card Component
const EnhancedKPICard = ({ title, value, change, gradient, icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -2, scale: 1.02 }}
    className={`
      relative bg-gradient-to-br ${gradient} 
      rounded-3xl p-6 text-white 
      shadow-2xl overflow-hidden w-full
      group cursor-pointer
    `}
  >
    {/* G2 Curve Background Elements */}
    <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 g2-curve group-hover:scale-110 transition-transform duration-500" />
    <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 g2-curve-soft group-hover:scale-125 transition-transform duration-700" />
    
    <div className="relative z-10">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{icon}</span>
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.3 }}
          className="text-xs bg-white/30 px-3 py-1.5 rounded-2xl backdrop-blur-sm"
        >
          {change}
        </motion.span>
      </div>
      <p className="text-white/90 text-sm mb-2 font-medium">{title}</p>
      <p className="text-4xl font-bold group-hover:scale-105 transition-transform duration-300">{value}</p>
    </div>
  </motion.div>
);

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

// Text animation for subtle reveals
const textVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

// API function to fetch partners data
const fetchPartnersData = async () => {
  try {
    const response = await axios.get("/api/partners/", {});

    if (response.data && response.data.success) {
      return response.data.data; // Array of partner objects
    } else {
      throw new Error(response.data.message || "No data found");
    }
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to fetch partners data");
  }
};

// Demo data for when API is not ready
const demoPartners = [
  {
    ASM: "ASM Name 1",
    DISTRICTS: "District 1",
    "BTS ID": "P001",
    "BTS(TALUK)": "Taluk 1",
    "Partner Category": "primary",
    "Partner Name": "John Doe",
  },
  {
    ASM: "ASM Name 2",
    DISTRICTS: "District 2",
    "BTS ID": "P002",
    "BTS(TALUK)": "Taluk 2",
    "Partner Category": "secondary",
    "Partner Name": "Jane Smith",
  },
];

// Function to transform API data to component format
const transformApiData = (apiData) => {
  return apiData.map((partner, index) => ({
    uniqueId: partner["BTS ID"] || `partner-${index}`,
    name: partner["Partner Name"] || "Unknown Partner",
    id: partner["BTS ID"] || `P${index.toString().padStart(3, "0")}`,
    category: (partner["Partner Category"] || "trial").toLowerCase(),
    amount: partner.amount || Math.floor(Math.random() * 20000) + 5000, // Demo amount
    status: "active", // Default status
    email: partner.email || "",
    phone: partner.phone || "",
    joinDate: partner.joinDate || new Date().toISOString().split("T")[0],
    asm: partner["ASM"] || "Unknown ASM",
    district: partner["DISTRICTS"] || "Unknown District",
    taluk: partner["BTS(TALUK)"] || "Unknown Taluk",
  }));
};

// Parent component that manages the partners state
export default function PartnerManagementWrapper() {
  const [partners, setPartners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch partners data on component mount
  useEffect(() => {
    const loadPartnersData = async () => {
      try {
        setIsLoading(true);
        // Try to fetch from API first
        const apiData = await fetchPartnersData();
        const transformedData = transformApiData(apiData);
        setPartners(transformedData);
      } catch (apiError) {
        console.log("API not ready, using demo data:", apiError.message);
        // Fallback to demo data if API fails
        const transformedDemoData = transformApiData(demoPartners);
        setPartners(transformedDemoData);
      } finally {
        setIsLoading(false);
      }
    };

    loadPartnersData();
  }, []);

  const handlePartnerUpdate = (partner, action) => {
    if (action === "add") {
      setPartners([...partners, partner]);
    } else if (action === "update") {
      setPartners(
        partners.map((p) => (p.uniqueId === partner.uniqueId ? partner : p))
      );
    } else if (action === "delete") {
      setPartners(partners.filter((p) => p.uniqueId !== partner.uniqueId));
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50/30 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-red-200 border-t-red-600 rounded-full mx-auto mb-4"
          />
          <p className="text-gray-600">Loading partners data...</p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50/30 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Error Loading Data
          </h3>
          <p className="text-gray-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/30">
      <style jsx>{`
        .shadow-neo-light {
          box-shadow: 
            8px 8px 16px #d1d9e6,
            -8px -8px 16px #ffffff;
        }
        .shadow-neo-medium {
          box-shadow: 
            12px 12px 24px #d1d9e6,
            -12px -12px 24px #ffffff;
        }
        .shadow-neo-dark {
          box-shadow: 
            4px 4px 8px #d1d9e6,
            -4px -4px 8px #ffffff;
        }
        .g2-curve {
          border-radius: 28% 72% 70% 30% / 30% 30% 70% 70%;
        }
        .g2-curve-soft {
          border-radius: 40% 60% 60% 40% / 60% 30% 70% 40%;
        }
      `}</style>
      <PartnerManagement
        partners={partners}
        onPartnerUpdate={handlePartnerUpdate}
      />
    </div>
  );
}

// The PartnerManagement component (with refined professional design)
function PartnerManagement({ partners = [], onPartnerUpdate }) {
  const [activeCategory, setActiveCategory] = useState("active");
  const [partnerType, setPartnerType] = useState("primary");
  const [editingPartner, setEditingPartner] = useState(null);
  const [newPartner, setNewPartner] = useState({
    name: "",
    id: "",
    category: "primary",
    amount: 0,
    status: "active",
    email: "",
    phone: "",
    joinDate: new Date().toISOString().split("T")[0],
  });
  const [baseAmount, setBaseAmount] = useState(10000);

  const addPartner = () => {
    if (!newPartner.name || !newPartner.id || newPartner.amount <= 0) {
      alert("Please fill all required fields with valid values");
      return;
    }

    const partner = {
      ...newPartner,
      uniqueId: editingPartner
        ? editingPartner.uniqueId
        : Date.now().toString(),
    };

    if (onPartnerUpdate) {
      onPartnerUpdate(partner, editingPartner ? "update" : "add");
    }

    setEditingPartner(null);
    setNewPartner({
      name: "",
      id: "",
      category: "primary",
      amount: 0,
      status: "active",
      email: "",
      phone: "",
      joinDate: new Date().toISOString().split("T")[0],
    });
  };

  const deletePartner = (uniqueId) => {
    if (window.confirm("Are you sure you want to delete this partner?")) {
      if (onPartnerUpdate) {
        onPartnerUpdate({ uniqueId }, "delete");
      }
    }
  };

  const editPartner = (partner) => {
    setNewPartner({
      name: partner.name || "",
      id: partner.id || "",
      category: partner.category || "primary",
      amount: partner.amount || 0,
      status: partner.status || "active",
      email: partner.email || "",
      phone: partner.phone || "",
      joinDate: partner.joinDate || new Date().toISOString().split("T")[0],
    });
    setEditingPartner(partner);
  };

  const togglePartnerStatus = (uniqueId) => {
    const partner = partners.find((p) => p.uniqueId === uniqueId);
    if (partner && onPartnerUpdate) {
      const updatedPartner = {
        ...partner,
        status: partner.status === "active" ? "inactive" : "active",
      };
      onPartnerUpdate(updatedPartner, "update");
    }
  };

  const calculatePartnerCategory = (amount) => {
    if (amount >= baseAmount) return "primary";
    if (amount >= baseAmount * 0.5) return "secondary";
    if (amount >= baseAmount * 0.25) return "trial";
    return "inactive";
  };

  const filteredPartners = partners.filter((partner) => {
    if (activeCategory === "active") {
      return partner.status === "active";
    } else {
      return partner.status === "inactive";
    }
  });

  const primaryPartners = filteredPartners.filter(
    (p) => p.category === "primary"
  );
  const secondaryPartners = filteredPartners.filter(
    (p) => p.category === "secondary"
  );
  const trialPartners = filteredPartners.filter((p) => p.category === "trial");

  const getPartnersByType = () => {
    if (activeCategory === "active") {
      return filteredPartners.filter(
        (partner) => partner.category === partnerType
      );
    }
    return filteredPartners;
  };

  const getTotalRevenue = () => {
    return partners
      .filter((p) => p.status === "active")
      .reduce((sum, p) => sum + p.amount, 0);
  };

  return (
    <>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-10xl mx-auto p-4 md:p-6"
      >
        {/* Header Section */}
        <NeoCard className="mb-6 overflow-hidden" hover={false}>
          <div className="bg-gradient-to-r from-white to-gray-50/70 border-b border-gray-100/60 px-8 py-8">
            <motion.div
              variants={textVariants}
              className="flex items-center justify-between"
            >
              <div>
                <motion.h1
                  className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  Partner{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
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
                  Manage and track your business partnerships
                </p>
              </div>
              <motion.div
                variants={textVariants}
                className="bg-green-50 border border-green-200 rounded-2xl px-4 py-2 shadow-neo-light"
              >
                <p className="text-green-700 text-sm font-medium">
                  📡 Connected to ASM Partners API
                </p>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats Cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-4 gap-5 p-8 bg-gray-50/40 border-b border-gray-100/60"
          >
            {[
              {
                title: "Total Partners",
                value: partners.length,
                icon: "👥",
                gradient: "from-gray-500 to-gray-600",
                textColor: "text-white",
              },
              {
                title: "Active Partners",
                value: partners.filter((p) => p.status === "active").length,
                icon: "✅",
                gradient: "from-red-500 to-red-600",
                textColor: "text-white",
              },
              {
                title: "Primary Partners",
                value: primaryPartners.length,
                icon: "⭐",
                gradient: "from-gray-500 to-gray-600",
                textColor: "text-white",
              },
              {
                title: "Total Revenue",
                value: `₹${getTotalRevenue().toLocaleString()}`,
                icon: "💰",
                gradient: "from-red-500 to-red-600",
                textColor: "text-white",
              },
            ].map((stat, index) => (
              <EnhancedKPICard
                key={index}
                title={stat.title}
                value={stat.value}
                change="This Month"
                gradient={stat.gradient}
                icon={stat.icon}
                delay={index * 0.1}
              />
            ))}
          </motion.div>

          {/* Category Configuration */}
          <motion.div
            variants={itemVariants}
            className="bg-gray-50 p-8 border-b border-gray-100/60"
          >
            <motion.div
              variants={textVariants}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-2 h-8 bg-gradient-to-b from-red-600 to-red-700 rounded-full"></div>
              <h2 className="text-xl font-semibold text-gray-900">
                Category Configuration
              </h2>
            </motion.div>

            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <motion.div variants={itemVariants} className="flex flex-col">
                <label className="text-gray-700 font-medium mb-3 text-sm">
                  Base Amount Configuration
                </label>
                <EnhancedInput
                  type="number"
                  value={baseAmount}
                  onChange={(e) => setBaseAmount(Number(e.target.value))}
                  placeholder="Enter base amount"
                />
                <p className="text-gray-500 text-xs mt-2">
                  Set the base amount to automatically categorize partners
                </p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="lg:col-span-2"
              >
                <NeoCard className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Category Thresholds
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        level: "Primary",
                        range: `₹${baseAmount.toLocaleString()}+`,
                        gradient: "from-red-500 to-red-600",
                      },
                      {
                        level: "Secondary",
                        range: `₹${(baseAmount * 0.5).toLocaleString()} - ₹${(
                          baseAmount - 1
                        ).toLocaleString()}`,
                        gradient: "from-red-500 to-red-600",
                      },
                      {
                        level: "Trial",
                        range: `₹${(baseAmount * 0.25).toLocaleString()} - ₹${(
                          baseAmount * 0.5 -
                          1
                        ).toLocaleString()}`,
                        gradient: "from-red-500 to-red-600",
                      },
                    ].map((category, idx) => (
                      <motion.div
                        key={idx}
                        variants={textVariants}
                        whileHover={{ y: -2 }}
                        className={`bg-gradient-to-br ${category.gradient} text-white p-4 rounded-2xl border border-white/20 backdrop-blur-sm`}
                      >
                        <div className="font-semibold text-sm">
                          {category.level}
                        </div>
                        <div className="text-xs opacity-90 mt-1">
                          {category.range}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </NeoCard>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Navigation Tabs */}
          <motion.div variants={itemVariants} className="bg-gray-100">
            {/* Main Category Tabs */}
            <div className="flex border-b border-gray-100/60">
              {[
                {
                  key: "active",
                  label: "Active Partners",
                  count: partners.filter((p) => p.status === "active").length,
                },
                {
                  key: "inactive",
                  label: "Inactive Partners",
                  count: partners.filter((p) => p.status === "inactive").length,
                },
              ].map((category, index) => (
                <motion.button
                  key={category.key}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative px-8 py-4 font-medium text-sm transition-all duration-200 ${
                    activeCategory === category.key
                      ? "text-red-600 bg-white shadow-neo-dark"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                  onClick={() => setActiveCategory(category.key)}
                >
                  {category.label}
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      activeCategory === category.key
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {category.count}
                  </motion.span>
                  {activeCategory === category.key && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Partner Type Tabs */}
            <AnimatePresence>
              {activeCategory === "active" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex bg-gray-50/30 border-b border-gray-100/60"
                >
                  {[
                    {
                      key: "primary",
                      label: "Primary",
                      count: primaryPartners.length,
                      color: "text-red-600",
                    },
                    {
                      key: "secondary",
                      label: "Secondary",
                      count: secondaryPartners.length,
                      color: "text-red-600",
                    },
                    {
                      key: "trial",
                      label: "Trial",
                      count: trialPartners.length,
                      color: "text-red-600",
                    },
                  ].map((type, index) => (
                    <motion.button
                      key={type.key}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className={`px-6 py-3 font-medium text-sm transition-all duration-200 ${
                        partnerType === type.key
                          ? `${type.color} bg-white shadow-neo-light`
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                      onClick={() => setPartnerType(type.key)}
                    >
                      {type.label}
                      <span
                        className={`ml-2 px-2 py-1 rounded-full text-xs ${
                          partnerType === type.key
                            ? "bg-current text-white bg-opacity-20"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {type.count}
                      </span>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Partners Grid */}
          <motion.div variants={itemVariants} className="p-8">
            <motion.div
              variants={textVariants}
              className="flex justify-between items-center mb-8"
            >
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {activeCategory === "active"
                    ? `${
                        partnerType.charAt(0).toUpperCase() + partnerType.slice(1)
                      } Partners`
                    : "Inactive Partners"}
                </h2>
                <p className="text-gray-600 text-sm">
                  {getPartnersByType().length} partner
                  {getPartnersByType().length !== 1 ? "s" : ""} found
                </p>
              </div>
            </motion.div>

            {getPartnersByType().length === 0 ? (
              <NeoCard className="text-center py-16">
                <div className="text-5xl mb-4 opacity-40">👥</div>
                <h3 className="text-lg font-medium text-gray-700 mb-2">
                  No Partners Found
                </h3>
                <p className="text-gray-500 max-w-sm mx-auto">
                  {activeCategory === "active"
                    ? `No ${partnerType} partners available.`
                    : "No inactive partners at the moment."}
                </p>
              </NeoCard>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {getPartnersByType().map((partner, index) => (
                  <NeoCard key={partner.uniqueId} className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {partner.name}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3">
                          ID: {partner.id}
                        </p>
                        <div className="flex gap-2">
                          <span
                            className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              partner.category === "primary"
                                ? "bg-red-100 text-red-700"
                                : partner.category === "secondary"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-700"
                            }`}
                          >
                            {partner.category.toUpperCase()}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              partner.status === "active"
                                ? "bg-red-100 text-red-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {partner.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Amount:</span>
                        <span className="font-semibold text-gray-900">
                          ₹{partner.amount.toLocaleString()}
                        </span>
                      </div>
                      {partner.email && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Email:</span>
                          <span className="text-sm text-gray-700 truncate ml-2 max-w-[120px]">
                            {partner.email}
                          </span>
                        </div>
                      )}
                      {partner.phone && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Phone:</span>
                          <span className="text-sm text-gray-700">
                            {partner.phone}
                          </span>
                        </div>
                      )}
                      {partner.joinDate && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Joined:</span>
                          <span className="text-sm text-gray-700">
                            {new Date(partner.joinDate).toLocaleDateString()}
                          </span>
                        </div>
                      )}
                      {partner.asm && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">ASM:</span>
                          <span className="text-sm text-gray-700">
                            {partner.asm}
                          </span>
                        </div>
                      )}
                      {partner.district && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">District:</span>
                          <span className="text-sm text-gray-700">
                            {partner.district}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => editPartner(partner)}
                        className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-xl text-sm font-medium transition-colors shadow-neo-light"
                      >
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => togglePartnerStatus(partner.uniqueId)}
                        className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-colors shadow-neo-light ${
                          partner.status === "active"
                            ? "bg-amber-100 hover:bg-amber-200 text-amber-700"
                            : "bg-red-100 hover:bg-red-200 text-red-700"
                        }`}
                      >
                        {partner.status === "active" ? "Deactivate" : "Activate"}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => deletePartner(partner.uniqueId)}
                        className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded-xl text-sm font-medium transition-colors shadow-neo-light"
                      >
                        Delete
                      </motion.button>
                    </div>
                  </NeoCard>
                ))}
              </motion.div>
            )}
          </motion.div>
        </NeoCard>

        {/* Edit Partner Modal */}
        <AnimatePresence>
          {editingPartner && (
            <motion.div
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-0 flex items-center justify-center z-50 p-4 backdrop-blur-sm bg-black/20"
            >
              <NeoCard className="w-full max-w-md p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Edit Partner
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setEditingPartner(null);
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    ✕
                  </motion.button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Partner Name *
                    </label>
                    <EnhancedInput
                      value={newPartner.name}
                      onChange={(e) =>
                        setNewPartner({ ...newPartner, name: e.target.value })
                      }
                      placeholder="Enter partner name"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Partner ID *
                      </label>
                      <EnhancedInput
                        value={newPartner.id}
                        onChange={(e) =>
                          setNewPartner({ ...newPartner, id: e.target.value })
                        }
                        placeholder="Unique ID"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                      </label>
                      <EnhancedDropdown
                        value={newPartner.status}
                        onChange={(e) =>
                          setNewPartner({ ...newPartner, status: e.target.value })
                        }
                        options={[
                          { value: "active", label: "Active" },
                          { value: "inactive", label: "Inactive" },
                        ]}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <EnhancedInput
                        type="email"
                        value={newPartner.email}
                        onChange={(e) =>
                          setNewPartner({ ...newPartner, email: e.target.value })
                        }
                        placeholder="email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone
                      </label>
                      <EnhancedInput
                        type="tel"
                        value={newPartner.phone}
                        onChange={(e) =>
                          setNewPartner({ ...newPartner, phone: e.target.value })
                        }
                        placeholder="Phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Amount Paid *
                    </label>
                    <EnhancedInput
                      type="number"
                      value={newPartner.amount}
                      onChange={(e) => {
                        const amount = Number(e.target.value);
                        setNewPartner({
                          ...newPartner,
                          amount: amount,
                          category: calculatePartnerCategory(amount),
                        });
                      }}
                      placeholder="0"
                      min="0"
                    />
                    <div className="mt-2 p-3 bg-gray-50 rounded-xl shadow-neo-light">
                      <p className="text-sm font-medium text-gray-700">
                        Category:{" "}
                        <span className="capitalize">
                          {calculatePartnerCategory(newPartner.amount)}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Join Date
                    </label>
                    <EnhancedDateInput
                      value={newPartner.joinDate}
                      onChange={(e) =>
                        setNewPartner({ ...newPartner, joinDate: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="flex gap-3 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setEditingPartner(null);
                    }}
                    className="flex-1 border border-gray-300 text-gray-700 px-4 py-3 rounded-2xl font-medium transition-colors hover:bg-gray-50 shadow-neo-light"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addPartner}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-2xl font-medium transition-colors shadow-neo-dark"
                  >
                    Update Partner
                  </motion.button>
                </div>
              </NeoCard>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}