import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  demoASMs, 
  demoPartners, 
  demoAssignments,
  categoryConfig,
  statusConfig,
  formatCurrency
} from "../ZMPartner/components/data/constants.js";


// Sample metrics data for DSR reports
const metrics = [
  { key: "sales", label: "Applications" },
  { key: "leads", label: "POP" },
  { key: "meetings", label: "E-Sign" },
  { key: "proposals", label: "Calls" },
  { key: "new_live_partners", label: "New Live Partners" },
  { key: "activations", label: "Activations" },
  { key: "sd_collection", label: "SD Collection" },
  { key: "new_taluk", label: "New Taluk" },
];


// Generate dummy DSR data for ASMs
const generateDSRData = (asmId, date) => {
  return {
    asmId,
    date: date || new Date().toISOString().split('T')[0],
    sales_target: Math.floor(Math.random() * 50) + 20,
    sales_achieved: Math.floor(Math.random() * 50) + 15,
    leads_target: Math.floor(Math.random() * 30) + 10,
    leads_achieved: Math.floor(Math.random() * 30) + 8,
    meetings_target: Math.floor(Math.random() * 20) + 5,
    meetings_achieved: Math.floor(Math.random() * 20) + 3,
    proposals_target: Math.floor(Math.random() * 15) + 5,
    proposals_achieved: Math.floor(Math.random() * 15) + 2,
  };
};

// Generate dummy SD collections data
const generateSDCollections = (asmIds) => {
  const statuses = ["completed", "pending", "failed"];
  const collections = [];
  
  asmIds.forEach(asmId => {
    const collectionCount = Math.floor(Math.random() * 8) + 3;
    
    for (let i = 0; i < collectionCount; i++) {
      const amount = Math.floor(Math.random() * 50000) + 10000;
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30));
      
      // Find ASM details
      const asm = demoASMs.find(a => a.id === asmId);
      // Find partners assigned to this ASM
      const assignedPartners = demoAssignments.filter(a => a.asmId === asmId);
      const partner = assignedPartners[Math.floor(Math.random() * assignedPartners.length)];
      
      collections.push({
        id: `SD${asmId.slice(3)}${i + 1}`,
        asmId,
        asmName: asm?.name || "Unknown ASM",
        partnerId: partner?.partnerId || "P000",
        partnerName: partner?.partnerName || "Unknown Partner",
        date: date.toISOString().split('T')[0],
        amount: amount,
        status: status,
        note: status === "completed" ? "Successfully collected" : 
              status === "pending" ? "Awaiting payment" : "Payment failed",
        zone: asm?.zone || "Unknown Zone",
        state: asm?.state || "Unknown State"
      });
    }
  });
  
  return collections;
};

function ZMReports() {
  const [activeTab, setActiveTab] = useState("securityDeposits");
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setDate(new Date().getDate() - 30))
      .toISOString()
      .split("T")[0],
    end: new Date().toISOString().split("T")[0],
  });
  const [selectedASM, setSelectedASM] = useState("all");
  const [sdCollections, setSdCollections] = useState([]);
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [dsrData, setDsrData] = useState({});
  const [loading, setLoading] = useState(false);
  const [expandedASMs, setExpandedASMs] = useState(new Set());

  // Initialize data
  useEffect(() => {
    initializeData();
  }, []);

  // Filter collections by date range and ASM
  useEffect(() => {
    if (sdCollections.length > 0) {
      const filtered = sdCollections.filter((collection) => {
        const collectionDate = collection.date;
        const dateInRange = collectionDate >= dateRange.start && collectionDate <= dateRange.end;
        const asmMatch = selectedASM === "all" || collection.asmId === selectedASM;
        return dateInRange && asmMatch;
      });
      setFilteredCollections(filtered);
    }
  }, [dateRange, selectedASM, sdCollections]);

  const initializeData = () => {
    setLoading(true);
    
    // Generate SD collections for all ASMs
    const allASMIds = demoASMs.map(asm => asm.id);
    const collections = generateSDCollections(allASMIds);
    setSdCollections(collections);
    
    // Generate DSR data for all ASMs
    const dsrDataMap = {};
    allASMIds.forEach(asmId => {
      dsrDataMap[asmId] = generateDSRData(asmId);
    });
    setDsrData(dsrDataMap);
    
    setLoading(false);
  };

  const calculateSummary = (collections) => {
    const totalAmount = collections.reduce(
      (sum, collection) => sum + parseFloat(collection.amount || 0),
      0
    );
    
    const completedCollections = collections.filter(
      (collection) => collection.status === "completed"
    );
    
    const collectedAmount = completedCollections.reduce(
      (sum, collection) => sum + parseFloat(collection.amount || 0),
      0
    );
    
    const collectionRate = totalAmount > 0 ? (collectedAmount / totalAmount) * 100 : 0;
    
    // Calculate ASM-wise stats
    const asmStats = {};
    collections.forEach(collection => {
      if (!asmStats[collection.asmId]) {
        asmStats[collection.asmId] = {
          asmName: collection.asmName,
          total: 0,
          collected: 0,
          pending: 0,
          completed: 0
        };
      }
      
      asmStats[collection.asmId].total += parseFloat(collection.amount || 0);
      if (collection.status === "completed") {
        asmStats[collection.asmId].collected += parseFloat(collection.amount || 0);
        asmStats[collection.asmId].completed++;
      } else if (collection.status === "pending") {
        asmStats[collection.asmId].pending++;
      }
    });
    
    return {
      totalAmount,
      collectedAmount,
      collectionRate,
      pendingCount: collections.filter(c => c.status === "pending").length,
      completedCount: completedCollections.length,
      totalCollections: collections.length,
      asmStats
    };
  };

  const summary = calculateSummary(filteredCollections);

  const toggleASMExpansion = (asmId) => {
    const newExpanded = new Set(expandedASMs);
    if (newExpanded.has(asmId)) {
      newExpanded.delete(asmId);
    } else {
      newExpanded.add(asmId);
    }
    setExpandedASMs(newExpanded);
  };

  const getASMPartners = (asmId) => {
    return demoAssignments
      .filter(assignment => assignment.asmId === asmId)
      .map(assignment => {
        const partner = demoPartners.find(p => p.id === assignment.partnerId);
        return {
          ...partner,
          asmName: assignment.asmName
        };
      });
  };

  const getZoneWiseStats = () => {
    const zoneStats = {};
    
    demoASMs.forEach(asm => {
      if (!zoneStats[asm.zone]) {
        zoneStats[asm.zone] = {
          asmCount: 0,
          partnerCount: 0,
          totalCollections: 0,
          totalAmount: 0,
          collectedAmount: 0
        };
      }
      
      zoneStats[asm.zone].asmCount++;
      
      // Count partners in this zone
      const zonePartners = demoAssignments.filter(a => 
        demoASMs.find(asm => asm.id === a.asmId)?.zone === asm.zone
      );
      zoneStats[asm.zone].partnerCount = new Set(zonePartners.map(p => p.partnerId)).size;
      
      // Calculate collection stats for this zone
      const zoneCollections = filteredCollections.filter(c => c.zone === asm.zone);
      zoneStats[asm.zone].totalCollections = zoneCollections.length;
      zoneStats[asm.zone].totalAmount = zoneCollections.reduce((sum, c) => sum + parseFloat(c.amount), 0);
      zoneStats[asm.zone].collectedAmount = zoneCollections
        .filter(c => c.status === "completed")
        .reduce((sum, c) => sum + parseFloat(c.amount), 0);
    });
    
    return zoneStats;
  };

  const zoneStats = getZoneWiseStats();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-gray-50 via-white to-gray-100 p-6 sm:p-8"
    >
      <div className="max-w-10xl mx-auto mt-4">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8 text-center sm:text-left"
        >
          <motion.h1 
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Zonal Manager{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700 relative">
              Reports
              <motion.span 
                className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              />
            </span>
          </motion.h1>
          <p className="text-gray-600 text-lg sm:text-xl mt-2">
            Comprehensive view of ASM performance and security deposit collections
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap border-b border-gray-200 bg-gray-50 rounded-t-2xl mb-8"
        >
          {["securityDeposits", "dsrReports", "asmPerformance"].map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 sm:px-6 py-3 sm:py-4 font-semibold text-sm sm:text-base transition-all duration-300 relative ${
                activeTab === tab
                  ? "text-red-600 bg-white rounded-t-lg"
                  : "text-gray-600 hover:text-gray-600 hover:bg-gray-100"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-700 rounded-t-full"
                />
              )}
              {tab === "securityDeposits"
                ? "📊 Security Deposits"
                : tab === "dsrReports"
                ? "📈 DSR Reports"
                : "👥 ASM Performance"}
            </motion.button>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white p-4 sm:p-6 rounded-lg shadow-lg mb-6 grid grid-cols-1 lg:grid-cols-3 gap-4 w-full max-w-full mx-auto"
        >
          <div className="flex flex-col">
            <span className="text-gray-700 font-medium mb-2">Date Range:</span>
            <div className="flex flex-col sm:flex-row gap-2">
              <motion.input
                type="date"
                value={dateRange.start}
                onChange={(e) =>
                  setDateRange({ ...dateRange, start: e.target.value })
                }
                whileFocus={{ scale: 1.02 }}
                className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
              />
              <span className="mx-2 text-gray-600 self-center">to</span>
              <motion.input
                type="date"
                value={dateRange.end}
                onChange={(e) =>
                  setDateRange({ ...dateRange, end: e.target.value })
                }
                whileFocus={{ scale: 1.02 }}
                className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span className="text-gray-700 font-medium mb-2">Filter by ASM:</span>
            <motion.select
              value={selectedASM}
              onChange={(e) => setSelectedASM(e.target.value)}
              whileFocus={{ scale: 1.02 }}
              className="border-2 border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-base w-full"
            >
              <option value="all">All ASMs</option>
              {demoASMs.map(asm => (
                <option key={asm.id} value={asm.id}>
                  {asm.name} - {asm.zone}
                </option>
              ))}
            </motion.select>
          </div>

          <div className="flex items-end">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={initializeData}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-2 rounded-lg font-semibold shadow-lg w-full"
            >
              Apply Filters
            </motion.button>
          </div>
        </motion.div>

        {/* Security Deposits Content */}
        <AnimatePresence mode="wait">
          {activeTab === "securityDeposits" && (
            <motion.div
              key="securityDeposits"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
                  Security Deposit Collections
                  {selectedASM !== "all" && (
                    <span className="text-red-600 ml-2">
                      - {demoASMs.find(asm => asm.id === selectedASM)?.name}
                    </span>
                  )}
                </h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={initializeData}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium text-sm mt-2 sm:mt-0"
                >
                  🔄 Refresh Data
                </motion.button>
              </div>

              {loading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-4 text-gray-600"
                >
                  Loading security deposit collections...
                </motion.div>
              )}

              {/* Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    label: "Total Security Deposits",
                    value: summary.totalAmount,
                    bg: "red",
                    symbol: "₹",
                  },
                  {
                    label: "Amount Collected",
                    value: summary.collectedAmount,
                    bg: "green",
                    symbol: "₹",
                  },
                  {
                    label: "Collection Rate",
                    value: summary.collectionRate.toFixed(2),
                    bg: "purple",
                    symbol: "%",
                  },
                  {
                    label: "Completed Collections",
                    value: `${summary.completedCount}/${summary.totalCollections}`,
                    bg: "orange",
                    symbol: "✓",
                  },
                ].map((card) => (
                  <motion.div
                    key={card.label}
                    whileHover={{ scale: 1.03, y: -5 }}
                    className={`bg-${card.bg}-50 rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center shadow-md hover:shadow-lg transition-all duration-300`}
                  >
                    <div>
                      <h3
                        className={`text-${card.bg}-800 font-medium text-sm`}
                      >
                        {card.label}
                      </h3>
                      <p
                        className={`text-2xl sm:text-3xl font-bold text-${card.bg}-800 mt-1`}
                      >
                        {card.symbol}
                        {card.symbol === "₹" ? card.value.toLocaleString() : card.value}
                      </p>
                    </div>
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className={`w-12 h-12 bg-${card.bg}-100 rounded-lg mt-2 sm:mt-0 flex items-center justify-center`}
                    >
                      <span className={`text-${card.bg}-600 text-xl`}>
                        {card.symbol}
                      </span>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Zone-wise Performance */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Zone-wise Performance</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.entries(zoneStats).map(([zone, stats]) => (
                    <motion.div
                      key={zone}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <h4 className="font-semibold text-gray-800">{zone}</h4>
                      <div className="mt-2 space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span>ASMs:</span>
                          <span className="font-medium">{stats.asmCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Partners:</span>
                          <span className="font-medium">{stats.partnerCount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Collections:</span>
                          <span className="font-medium">{stats.totalCollections}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Collected:</span>
                          <span className="font-medium">₹{stats.collectedAmount.toLocaleString()}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* ASM-wise Collections */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">ASM-wise Collections</h3>
                <div className="space-y-4">
                  {Object.entries(summary.asmStats).map(([asmId, stats]) => (
                    <motion.div
                      key={asmId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div 
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleASMExpansion(asmId)}
                      >
                        <div>
                          <h4 className="font-semibold text-gray-800">{stats.asmName}</h4>
                          <p className="text-sm text-gray-600">
                            Total: ₹{stats.total.toLocaleString()} | 
                            Collected: ₹{stats.collected.toLocaleString()} | 
                            Rate: {stats.total > 0 ? ((stats.collected / stats.total) * 100).toFixed(1) : 0}%
                          </p>
                        </div>
                        <motion.div
                          animate={{ rotate: expandedASMs.has(asmId) ? 180 : 0 }}
                          className="text-gray-500"
                        >
                          ▼
                        </motion.div>
                      </div>
                      
                      <AnimatePresence>
                        {expandedASMs.has(asmId) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4"
                          >
                            <h5 className="font-medium text-gray-700 mb-2">Assigned Partners:</h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {getASMPartners(asmId).map(partner => (
                                <div key={partner.id} className="bg-white rounded p-3 border">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <p className="font-medium">{partner.name}</p>
                                      <p className="text-sm text-gray-600">{partner.district}, {partner.taluk}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded text-xs ${
                                      categoryConfig[partner.category]?.bgColor
                                    } ${categoryConfig[partner.category]?.color}`}>
                                      {categoryConfig[partner.category]?.label}
                                    </span>
                                  </div>
                                  <div className="mt-2 text-sm">
                                    <div className="flex justify-between">
                                      <span>Total:</span>
                                      <span>{formatCurrency(partner.totalAmount)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span>Paid:</span>
                                      <span>{formatCurrency(partner.amountPaid)}</span>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* SD Collections Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 text-sm sm:text-base">
                  <thead className="bg-gray-50">
                    <tr>
                      {[
                        "ID",
                        "ASM",
                        "Partner",
                        "Zone",
                        "Date",
                        "Amount",
                        "Status",
                        "Note",
                      ].map((header) => (
                        <th
                          key={header}
                          className="px-4 sm:px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCollections.map((collection) => (
                      <motion.tr
                        key={collection.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="hover:bg-gray-50"
                      >
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-900 font-medium">
                          #{collection.id}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <div className="flex flex-col">
                            <div className="text-gray-900 font-medium">
                              {collection.asmName}
                            </div>
                            <div className="text-gray-500 text-xs">
                              {collection.asmId}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <div className="flex flex-col">
                            <div className="text-gray-900 font-medium">
                              {collection.partnerName}
                            </div>
                            <div className="text-gray-500 text-xs">
                              {collection.partnerId}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600">
                          {collection.zone}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          {new Date(collection.date).toLocaleDateString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap font-semibold">
                          ₹{parseFloat(collection.amount).toLocaleString()}
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              collection.status === "completed"
                                ? "bg-emerald-100 text-emerald-800"
                                : collection.status === "pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {collection.status?.toUpperCase() || "UNKNOWN"}
                          </span>
                        </td>
                        <td className="px-4 sm:px-6 py-3 whitespace-nowrap text-gray-600 max-w-xs truncate">
                          {collection.note || "-"}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {!loading && filteredCollections.length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8 text-gray-500 text-base"
                >
                  No security deposit collections found for the selected criteria
                </motion.div>
              )}
            </motion.div>
          )}

          {/* DSR Reports Content */}
          {activeTab === "dsrReports" && (
            <motion.div
              key="dsrReports"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                Daily Sales Reports
                {selectedASM !== "all" && (
                  <span className="text-red-600 ml-2">
                    - {demoASMs.find(asm => asm.id === selectedASM)?.name}
                  </span>
                )}
              </h2>

              {Object.keys(dsrData).length > 0 ? (
                <div className="space-y-6">
                  {/* ASM Selection for DSR */}
                  {selectedASM === "all" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                      {demoASMs.slice(0, 6).map(asm => (
                        <motion.div
                          key={asm.id}
                          whileHover={{ scale: 1.02 }}
                          className={`bg-gray-50 p-4 rounded-lg border-2 cursor-pointer ${
                            expandedASMs.has(asm.id) 
                              ? "border-red-500 bg-red-50" 
                              : "border-gray-200"
                          }`}
                          onClick={() => toggleASMExpansion(asm.id)}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <h3 className="font-semibold text-gray-800">{asm.name}</h3>
                              <p className="text-sm text-gray-600">{asm.zone}</p>
                            </div>
                            <motion.div
                              animate={{ rotate: expandedASMs.has(asm.id) ? 180 : 0 }}
                              className="text-gray-500"
                            >
                              ▼
                            </motion.div>
                          </div>
                          
                          <AnimatePresence>
                            {expandedASMs.has(asm.id) && dsrData[asm.id] && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3"
                              >
                                <DSRDetails dsrData={dsrData[asm.id]} asmName={asm.name} />
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Single ASM DSR View */}
                  {selectedASM !== "all" && dsrData[selectedASM] && (
                    <DSRDetails 
                      dsrData={dsrData[selectedASM]} 
                      asmName={demoASMs.find(asm => asm.id === selectedASM)?.name} 
                    />
                  )}

                  {selectedASM === "all" && !expandedASMs.size && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 text-gray-500"
                    >
                      Click on an ASM card to view their DSR details
                    </motion.div>
                  )}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-6 text-gray-500 text-base"
                >
                  No DSR data available for the selected criteria
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ASM Performance Content */}
          {activeTab === "asmPerformance" && (
            <motion.div
              key="asmPerformance"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
                ASM Performance Overview
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {demoASMs.map(asm => {
                  const asmCollections = filteredCollections.filter(c => c.asmId === asm.id);
                  const asmDsr = dsrData[asm.id];
                  const asmPartners = getASMPartners(asm.id);
                  
                  const totalCollections = asmCollections.length;
                  const completedCollections = asmCollections.filter(c => c.status === "completed").length;
                  const totalAmount = asmCollections.reduce((sum, c) => sum + parseFloat(c.amount), 0);
                  const collectedAmount = asmCollections
                    .filter(c => c.status === "completed")
                    .reduce((sum, c) => sum + parseFloat(c.amount), 0);
                  
                  const achievementRate = asmDsr ? (
                    (metrics.reduce((sum, m) => sum + (Number(asmDsr[`${m.key}_achieved`]) || 0), 0) /
                    metrics.reduce((sum, m) => sum + (Number(asmDsr[`${m.key}_target`]) || 1), 1)) * 100
                  ) : 0;

                  return (
                    <motion.div
                      key={asm.id}
                      whileHover={{ scale: 1.02, y: -2 }}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-800 text-lg">{asm.name}</h3>
                          <p className="text-sm text-gray-600">{asm.zone} • {asm.district}</p>
                        </div>
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-medium">
                          {asmPartners.length} Partners
                        </span>
                      </div>

                      {/* Performance Metrics */}
                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            {achievementRate.toFixed(1)}%
                          </div>
                          <div className="text-xs text-gray-600">DSR Achievement</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-red-600">
                            {completedCollections}/{totalCollections}
                          </div>
                          <div className="text-xs text-gray-600">SD Collections</div>
                        </div>
                      </div>

                      {/* Collection Progress */}
                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Collection Rate</span>
                          <span className="font-medium">
                            {totalAmount > 0 ? ((collectedAmount / totalAmount) * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${totalAmount > 0 ? (collectedAmount / totalAmount) * 100 : 0}%` }}
                            transition={{ duration: 0.5 }}
                            className="bg-green-500 h-2 rounded-full"
                          />
                        </div>
                      </div>

                      {/* Partner List */}
                      <div className="mt-3">
                        <h4 className="font-medium text-gray-700 text-sm mb-2">Assigned Partners:</h4>
                        <div className="space-y-1">
                          {asmPartners.slice(0, 3).map(partner => (
                            <div key={partner.id} className="flex justify-between items-center text-xs">
                              <span className="truncate">{partner.name}</span>
                              <span className={`px-1 rounded ${
                                categoryConfig[partner.category]?.bgColor
                              } ${categoryConfig[partner.category]?.color}`}>
                                {categoryConfig[partner.category]?.label}
                              </span>
                            </div>
                          ))}
                          {asmPartners.length > 3 && (
                            <div className="text-xs text-gray-500 text-center">
                              +{asmPartners.length - 3} more partners
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// DSR Details Component
function DSRDetails({ dsrData, asmName }) {
  const totalTarget = metrics.reduce(
    (sum, m) => sum + (Number(dsrData[`${m.key}_target`]) || 0),
    0
  );
  
  const totalAchieved = metrics.reduce(
    (sum, m) => sum + (Number(dsrData[`${m.key}_achieved`]) || 0),
    0
  );
  
  const achievementRate = totalTarget > 0 ? (totalAchieved / totalTarget) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white border border-gray-200 rounded-lg p-4"
    >
      <h3 className="font-semibold text-gray-800 mb-3">{asmName} - DSR Details</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 p-3 rounded-lg">
          <h4 className="text-gray-700 font-medium mb-2">Report Summary</h4>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">{dsrData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Targets:</span>
              <span className="font-medium">{totalTarget}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Achieved:</span>
              <span className="font-medium">{totalAchieved}</span>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-bold text-red-600"
            >
              {achievementRate.toFixed(1)}%
            </motion.div>
            <p className="text-gray-600 text-sm mt-1">Achievement Rate</p>
          </div>
        </div>
      </div>

      {/* Detailed Metrics Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              {["Metric", "Target", "Achieved", "Percentage"].map(
                (header) => (
                  <th
                    key={header}
                    className="px-4 py-2 text-left font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {header}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {metrics.map((metric) => {
              const target = Number(dsrData[`${metric.key}_target`]) || 0;
              const achieved = Number(dsrData[`${metric.key}_achieved`]) || 0;
              const percentage = target > 0 ? (achieved / target) * 100 : 0;

              return (
                <motion.tr
                  key={metric.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <td className="px-4 py-2 font-medium text-gray-900">
                    {metric.label}
                  </td>
                  <td className="px-4 py-2">{target}</td>
                  <td className="px-4 py-2">{achieved}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center">
                      <div className="w-20 bg-gray-200 rounded-full h-2 mr-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(percentage, 100)}%` }}
                          transition={{ duration: 0.5 }}
                          className="bg-red-500 h-2 rounded-full"
                        />
                      </div>
                      <span className="text-gray-600 text-xs">
                        {percentage.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export default ZMReports;