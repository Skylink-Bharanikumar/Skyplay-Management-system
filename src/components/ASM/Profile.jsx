import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Skyplaylogo from "../../assets/skyplay logo.jpg";
import { api } from "../../api/axios";
import mockUserData from "../../mock/mockUserData.json";

export default function Profile() {
  const location = useLocation();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const axiosapi = api;

  const email = location.state?.email || localStorage.getItem("email") || "";
  const role = localStorage.getItem("role") || "";

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!email) {
          throw new Error("No email provided");
        }

        // 1️⃣ DEMO MODE: Use mock data based on user role
        console.log("Demo mode: Using mock user data for role:", role);

        // Determine which mock data to use based on role
        let baseMockData;
        switch (role) {
          case "Zonal Manager":
            baseMockData = mockUserData.zonalManager;
            break;
          case "Technical Manager":
            baseMockData = mockUserData.technicalManager;
            break;
          case "Area Sales Manager":
            baseMockData = mockUserData.areaSalesManager;
            break;
          case "Customer Service Executives":
            baseMockData = mockUserData.customerServiceExecutive;
            break;
          case "Field Sales Executive":
            baseMockData = mockUserData.fieldSalesExecutive;
            break;
          default:
            baseMockData = mockUserData.defaultUser;
        }

        const demoUser = {
          ...baseMockData,
          name: localStorage.getItem("name") || baseMockData.name,
          email: localStorage.getItem("email") || baseMockData.email,
          role: localStorage.getItem("role") || baseMockData.role,
        };

        setUser(demoUser);
        setLoading(false);
        return;
      } catch (error) {
        console.error("Error fetching user data:", error);
        setError(error.message || "Failed to fetch user data");

        // Fallback to demo data with localStorage values
        let baseMockData;
        switch (role) {
          case "Zonal Manager":
            baseMockData = mockUserData.zonalManager;
            break;
          case "Technical Manager":
            baseMockData = mockUserData.technicalManager;
            break;
          case "Area Sales Manager":
            baseMockData = mockUserData.areaSalesManager;
            break;
          case "Customer Service Executives":
            baseMockData = mockUserData.customerServiceExecutive;
            break;
          case "Field Sales Executive":
            baseMockData = mockUserData.fieldSalesExecutive;
            break;
          default:
            baseMockData = mockUserData.defaultUser;
        }

        const fallbackUser = {
          ...baseMockData,
          name: localStorage.getItem("name") || baseMockData.name,
          email: localStorage.getItem("email") || baseMockData.email,
          role: localStorage.getItem("role") || baseMockData.role,
        };

        setUser(fallbackUser);
      } finally {
        setLoading(false);
      }
    };

    if (email) {
      fetchUserData();
    } else {
      setLoading(false);
      setError("No email provided");

      // Use demo data when no email is provided
      let baseMockData;
      switch (role) {
        case "Zonal Manager":
          baseMockData = mockUserData.zonalManager;
          break;
        case "Technical Manager":
          baseMockData = mockUserData.technicalManager;
          break;
        case "Area Sales Manager":
          baseMockData = mockUserData.areaSalesManager;
          break;
        case "Customer Service Executives":
          baseMockData = mockUserData.customerServiceExecutive;
          break;
        case "Field Sales Executive":
          baseMockData = mockUserData.fieldSalesExecutive;
          break;
        default:
          baseMockData = mockUserData.defaultUser;
      }

      const fallbackUser = {
        ...baseMockData,
        name: localStorage.getItem("name") || baseMockData.name,
        email: localStorage.getItem("email") || baseMockData.email,
        role: localStorage.getItem("role") || baseMockData.role,
      };
      setUser(fallbackUser);
    }
  }, [email, axiosapi, role]);

  // Get gradient colors based on role
  const getRoleGradient = () => {
    switch (role) {
      case "Zonal Manager":
        return "from-purple-500/10 to-purple-600/10";
      case "Technical Manager":
        return "from-blue-500/10 to-blue-600/10";
      case "Area Sales Manager":
        return "from-green-500/10 to-green-600/10";
      case "Customer Service Executives":
        return "from-orange-500/10 to-orange-600/10";
      case "Field Sales Executives":
        return "from-orange-500/10 to-orange-600/10";
      default:
        return "from-gray-500/10 to-gray-600/10";
    }
  };

  // Get role badge color
  const getRoleBadgeColor = () => {
    switch (role) {
      case "Zonal Manager":
        return "bg-gradient-to-r from-purple-500 to-purple-600 text-white";
      case "Technical Manager":
        return "bg-gradient-to-r from-blue-500 to-blue-600 text-white";
      case "Area Sales Manager":
        return "bg-gradient-to-r from-green-500 to-green-600 text-white";
      case "Customer Service Executives":
        return "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
      default:
        return "bg-gradient-to-r from-gray-500 to-gray-600 text-white";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/30">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="rounded-full h-16 w-16 border-4 border-white border-t-red-500 mb-4 neo-shadow-lg"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          />
          <motion.p
            className="text-gray-600 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Loading profile...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  // Error state
  if (error && !user.name) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50/30">
        <motion.div
          className="flex flex-col items-center text-center p-8 neo-card-primary rounded-3xl max-w-md mx-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="text-red-400 text-5xl mb-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⚠️
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Profile Not Found
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <motion.button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl hover:shadow-lg transition-all neo-button-primary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Retry
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30 p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* G2 Curve Background Elements */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-br from-red-400/5 to-blue-400/5 rounded-full -translate-y-48 translate-x-48 -z-10"></div>
      <div className="fixed bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-400/5 to-indigo-400/5 rounded-full translate-y-40 -translate-x-40 -z-10"></div>
      
      <div className="max-w-10xl mx-auto relative z-10">
        {/* Enhanced Professional Header */}
        <motion.div
          className="mb-8 text-center md:text-left"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <motion.h1
                className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                Employee{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600 relative">
                  Profile
                  <motion.span
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-400 to-red-600"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                </span>
              </motion.h1>

              <motion.div
                className="flex flex-col md:flex-row md:items-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-gray-600 text-lg font-medium">
                  Detailed professional information
                </p>
                <div className="flex gap-2 justify-center md:justify-start">
                  {role && (
                    <span
                      className={`text-xs px-3 py-1.5 rounded-full font-medium neo-shadow-sm ${getRoleBadgeColor()}`}
                    >
                      {role}
                    </span>
                  )}
                  {error && (
                    <span className="text-xs bg-gradient-to-r from-amber-500 to-amber-600 text-white px-3 py-1.5 rounded-full font-medium neo-shadow-sm">
                      Fallback Data
                    </span>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Professional Badge */}
            <motion.div
              className="neo-card-secondary rounded-2xl px-5 py-4 border-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full animate-pulse neo-shadow-sm"></div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-700">Active</p>
                  <p className="text-xs text-gray-500">Employee Status</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Professional Enhancement */}
          <div className="lg:col-span-1 space-y-6">
            {/* Enhanced Profile Card with G2 Curves */}
            <motion.div
              className="neo-card-primary rounded-3xl overflow-hidden relative"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              {/* G2 Curve Background */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-400/10 to-blue-400/10 rounded-full -translate-y-16 translate-x-16"></div>
              
              {/* Professional Header Banner */}
              <div
                className={`bg-gradient-to-r ${getRoleGradient()} h-28 relative border-b border-white/20`}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent"></div>
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-32 h-32 rounded-full border-4 border-white bg-white neo-shadow-lg overflow-hidden">
                      <img
                        src={user.avatar || Skyplaylogo}
                        alt="Profile"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = Skyplaylogo;
                        }}
                      />
                    </div>
                    <motion.div
                      className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full border-2 border-white flex items-center justify-center neo-shadow-sm"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    </motion.div>
                  </motion.div>
                </div>
              </div>

              {/* Professional Content */}
              <div className="pt-20 pb-6 px-6 text-center">
                <motion.h2
                  className="text-xl font-bold text-gray-900 mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {user.name}
                </motion.h2>
                <motion.p
                  className="text-gray-600 font-medium text-sm mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {user.designation}
                </motion.p>
                <motion.div
                  className="inline-flex items-center px-4 py-2 bg-white rounded-2xl neo-shadow-sm mb-4 border border-gray-100"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    {user.department}
                  </span>
                </motion.div>

                {/* Professional Stats */}
                <div className="mt-6 space-y-4">
                  <motion.div
                    className="flex justify-between items-center text-sm p-4 rounded-2xl neo-card-secondary border-0"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <span className="text-gray-500 font-medium">
                      Employee ID
                    </span>
                    <span className="font-mono font-semibold text-gray-700 bg-white px-3 py-1.5 rounded-xl text-xs neo-shadow-sm border border-gray-100">
                      {user.employeeId}
                    </span>
                  </motion.div>
                  <motion.div
                    className="flex justify-between items-center text-sm p-4 rounded-2xl neo-card-secondary border-0"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <span className="text-gray-500 font-medium">Status</span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-green-400 to-green-500 text-white neo-shadow-sm">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      {user.employeeStatus}
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Professional Details Card */}
            <motion.div
              className="neo-card-primary rounded-3xl p-6 relative overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* G2 Curve */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/5 to-purple-400/5 rounded-full -translate-y-10 translate-x-10"></div>
              
              <div className="flex items-center mb-6">
                <div className="w-2 h-2 bg-gradient-to-r from-red-400 to-red-500 rounded-full mr-3"></div>
                <h3 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                  Employment Details
                </h3>
              </div>

              <div className="space-y-5">
                {[
                  {
                    label: "Join Date",
                    value: user.joinDate,
                    format: "date",
                    icon: "📅",
                  },
                  { label: "Zone", value: user.zone, icon: "🗺️" },
                  {
                    label: "Reporting To",
                    value: user.reportingManager,
                    icon: "👨‍💼",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="pb-4 border-b border-gray-100 last:border-b-0 last:pb-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="flex items-center mb-2">
                      <span className="text-sm mr-2">{item.icon}</span>
                      <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">
                        {item.label}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-800 text-sm pl-5">
                      {item.format === "date" && item.value
                        ? new Date(item.value).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : item.value || "Not specified"}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Company Info Card */}
            <motion.div
              className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl neo-shadow-lg p-6 text-white relative overflow-hidden"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              {/* G2 Curve Background */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/10 rounded-full translate-y-10 -translate-x-10"></div>

              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  <h3 className="font-semibold text-sm">
                    SkyPlay Technologies
                  </h3>
                </div>
                <p className="text-red-100 text-sm mb-6 leading-relaxed">
                  Leading innovation in entertainment technology with
                  cutting-edge solutions and premium customer experiences.
                </p>

                <div className="space-y-3">
                  <motion.div
                    className="flex items-center text-red-100 text-sm"
                    whileHover={{ x: 5 }}
                  >
                    <span className="mr-3 text-base">🌐</span>
                    <a
                      href="https://www.skyplay.com"
                      className="hover:text-white underline transition-colors font-medium"
                    >
                      www.skyplay.com
                    </a>
                  </motion.div>
                  <motion.div
                    className="flex items-center text-red-100 text-sm"
                    whileHover={{ x: 5 }}
                  >
                    <span className="mr-3 text-base">📧</span>
                    <a
                      href="mailto:info@skyplay.com"
                      className="hover:text-white underline transition-colors font-medium"
                    >
                      info@skyplay.com
                    </a>
                  </motion.div>
                </div>

                <motion.div
                  className="mt-6 pt-4 border-t border-red-400/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="text-red-200 text-xs font-medium">
                    Last updated:{" "}
                    {new Date().toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Details Section - Professional Enhancement */}
          <div className="lg:col-span-3 space-y-6">
            <InfoSection
              title="Personal Information"
              icon="👤"
              fields={[
                { label: "Full Name", value: user.name },
                {
                  label: "Date of Birth",
                  value: user.dateOfBirth,
                  format: "date",
                },
                { label: "Blood Group", value: user.bloodGroup },
                { label: "Employee ID", value: user.employeeId, mono: true },
              ]}
              delay={0.1}
            />

            <InfoSection
              title="Professional Information"
              icon="💼"
              fields={[
                { label: "Designation", value: user.designation },
                { label: "Department", value: user.department },
                { label: "Zone", value: user.zone },
                { label: "Reporting Manager", value: user.reportingManager },
                {
                  label: "Join Date",
                  value: user.joinDate,
                  format: "date",
                },
                {
                  label: "Employment Status",
                  value: user.employeeStatus,
                  badge: true,
                },
              ]}
              delay={0.2}
            />

            <InfoSection
              title="Contact Information"
              icon="📱"
              fields={[
                { label: "Email Address", value: user.email, type: "email" },
                { label: "Phone Number", value: user.phone, type: "phone" },
                { label: "Office Address", value: user.address, span: 2 },
              ]}
              delay={0.3}
            />

            {/* Technical Manager Specific Fields */}
            {role === "Technical Manager" && user.technicalSkills && (
              <InfoSection
                title="Technical Expertise"
                icon="🔧"
                fields={[
                  {
                    label: "Technical Skills",
                    value: user.technicalSkills?.join(", "),
                    span: 2,
                  },
                  {
                    label: "Certifications",
                    value: user.certifications?.join(", "),
                    span: 2,
                  },
                  {
                    label: "Specialization",
                    value: user.specialization,
                  },
                  {
                    label: "Experience",
                    value: user.experience,
                  },
                ]}
                delay={0.4}
              />
            )}

            {/* Additional Professional Section */}
            <motion.div
              className="neo-card-primary rounded-3xl overflow-hidden relative"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              {/* G2 Curve */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full -translate-y-8 translate-x-8"></div>
              
              <div className="bg-gradient-to-r from-gray-50 to-gray-75 px-6 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900 flex items-center text-sm uppercase tracking-wide">
                  <span className="text-lg mr-3 bg-white p-2 rounded-xl neo-shadow-sm border border-gray-100">📊</span>
                  Professional Summary
                </h3>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div
                    className="text-center p-5 neo-card-secondary rounded-2xl border-0"
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-2xl font-bold text-gray-800 mb-2">
                      Active
                    </div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide font-medium">
                      Status
                    </div>
                  </motion.div>

                  <motion.div
                    className="text-center p-5 neo-card-secondary rounded-2xl border-0"
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-2xl font-bold text-gray-800 mb-2">
                      {user.department}
                    </div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide font-medium">
                      Department
                    </div>
                  </motion.div>

                  <motion.div
                    className="text-center p-5 neo-card-secondary rounded-2xl border-0"
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="text-2xl font-bold text-gray-800 mb-2">
                      {user.zone}
                    </div>
                    <div className="text-xs text-gray-600 uppercase tracking-wide font-medium">
                      Zone
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Neomorphic CSS Styles */}
      <style jsx>{`
        .neo-card-primary {
          background: linear-gradient(145deg, #ffffff, #f8fafc);
          box-shadow: 
            8px 8px 16px #e2e8f0,
            -8px -8px 16px #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.5);
        }

        .neo-card-secondary {
          background: linear-gradient(145deg, #f8fafc, #f1f5f9);
          box-shadow: 
            4px 4px 8px #e2e8f0,
            -4px -4px 8px #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .neo-shadow-lg {
          box-shadow: 
            12px 12px 24px #e2e8f0,
            -12px -12px 24px #ffffff;
        }

        .neo-shadow-sm {
          box-shadow: 
            2px 2px 4px #e2e8f0,
            -2px -2px 4px #ffffff;
        }

        .neo-button-primary {
          background: linear-gradient(145deg, #ef4444, #dc2626);
          box-shadow: 
            4px 4px 8px #e2e8f0,
            -4px -4px 8px #ffffff;
        }
      `}</style>
    </motion.div>
  );
}

// Enhanced Professional Info Section Component
function InfoSection({ title, icon, fields, delay = 0 }) {
  return (
    <motion.div
      className="neo-card-primary rounded-3xl overflow-hidden relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
    >
      {/* G2 Curve */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-red-400/5 to-blue-400/5 rounded-full -translate-y-6 translate-x-6"></div>
      
      {/* Enhanced Section Header */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-75 px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 flex items-center text-sm uppercase tracking-wide">
            <span className="text-lg mr-3 bg-white p-2 rounded-xl neo-shadow-sm border border-gray-100">
              {icon}
            </span>
            {title}
          </h3>
          <div className="w-2 h-2 bg-gradient-to-r from-red-400 to-red-500 rounded-full"></div>
        </div>
      </div>

      {/* Enhanced Content Grid */}
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fields.map((field, index) => (
            <InfoField
              key={index}
              label={field.label}
              value={field.value}
              type={field.type}
              format={field.format}
              span={field.span}
              mono={field.mono}
              badge={field.badge}
              delay={delay + index * 0.1}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced Professional Info Field Component
function InfoField({
  label,
  value,
  type = "text",
  format,
  span = 1,
  mono = false,
  badge = false,
  delay = 0,
}) {
  const formatValue = () => {
    if (!value)
      return (
        <motion.span
          className="text-gray-400 italic text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.1 }}
        >
          Not specified
        </motion.span>
      );

    if (format === "date") {
      value = new Date(value).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }

    if (type === "email") {
      return (
        <motion.a
          href={`mailto:${value}`}
          className="text-gray-700 hover:text-red-500 hover:underline font-semibold transition-colors flex items-center group"
          whileHover={{ x: 2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay }}
        >
          {value}
          <span className="ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            ↗
          </span>
        </motion.a>
      );
    }

    if (type === "phone") {
      return (
        <motion.a
          href={`tel:${value.replace(/\s/g, "")}`}
          className="text-gray-700 hover:text-red-500 hover:underline font-semibold transition-colors flex items-center group"
          whileHover={{ x: 2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay }}
        >
          {value}
          <span className="ml-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            📞
          </span>
        </motion.a>
      );
    }

    if (badge) {
      return (
        <motion.span
          className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-green-400 to-green-500 text-white neo-shadow-sm"
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay }}
        >
          <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
          {value}
        </motion.span>
      );
    }

    return (
      <motion.span
        className={`font-semibold text-gray-800 ${
          mono ? "font-mono text-sm bg-white px-3 py-1.5 rounded-xl neo-shadow-sm border border-gray-100" : ""
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay }}
      >
        {value}
      </motion.span>
    );
  };

  return (
    <motion.div
      className={`${
        span === 2 ? "md:col-span-2" : ""
      } p-5 neo-card-secondary rounded-2xl border-0`}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      whileHover={{
        backgroundColor: "rgba(255, 255, 255, 1)",
        transition: { duration: 0.2 },
      }}
    >
      <p className="text-xs text-gray-500 uppercase font-semibold tracking-wider mb-3 flex items-center">
        <div className="w-1.5 h-1.5 bg-gradient-to-r from-gray-400 to-gray-500 rounded-full mr-2"></div>
        {label}
      </p>
      <div className="min-h-[24px] flex items-center">{formatValue()}</div>
    </motion.div>
  );
}