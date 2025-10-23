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

        // 2️⃣ BACKEND API (COMMENTED OUT FOR NOW - WILL BE ENABLED ONCE BACKEND IS READY)
        /*
        try {
          const response = await axiosapi.get(`/api/profile`, {
            params: { email },
            headers: {
              'Authorization': `Bearer ${sessionStorage.getItem("token")}`
            }
          });

          if (response.data.success) {
            setUser(response.data.user);
          } else {
            throw new Error(response.data.message || 'Failed to fetch user data');
          }
        } catch (apiError) {
          console.error("API Error, falling back to demo data:", apiError);
          // Fall back to demo data if API fails
          throw new Error('API unavailable, using demo data');
        }
        */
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
        return "from-purple-50 to-purple-75";
      case "Technical Manager":
        return "from-blue-50 to-blue-75";
      case "Area Sales Manager":
        return "from-green-50 to-green-75";
      case "Customer Service Executives":
        return "from-orange-50 to-orange-75";
      default:
        return "from-gray-50 to-gray-75";
    }
  };

  // Get role badge color
  const getRoleBadgeColor = () => {
    switch (role) {
      case "Zonal Manager":
        return "bg-purple-50 text-purple-600 border-purple-100";
      case "Technical Manager":
        return "bg-blue-50 text-blue-600 border-blue-100";
      case "Area Sales Manager":
        return "bg-green-50 text-green-600 border-green-100";
      case "Customer Service Executives":
        return "bg-orange-50 text-orange-600 border-orange-100";
      default:
        return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-25 to-gray-75">
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="rounded-full h-16 w-16 border-4 border-gray-100 border-t-red-500 mb-4"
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-25 to-gray-75">
        <motion.div
          className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-soft max-w-md mx-4"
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
            className="px-6 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors shadow-sm"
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
      className="min-h-screen bg-gradient-to-br from-gray-25 to-gray-75 p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-10xl mx-auto">
        {/* Enhanced Header */}
        <motion.div
          className="mb-8 text-center md:text-left"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            Employee{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r  from-red-500 to-red-500 relative">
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
            className="flex flex-col md:flex-row md:items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <p className="text-gray-600">Detailed professional information</p>
            <div className="flex gap-2 justify-center md:justify-start">
              <span className="text-xs bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full border border-blue-100">
                Demo Mode
              </span>
              {role && (
                <span className={`text-xs px-2.5 py-1 rounded-full border ${getRoleBadgeColor()}`}>
                  {role}
                </span>
              )}
              {error && (
                <span className="text-xs bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full border border-amber-100">
                  Fallback Data
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Enhanced */}
          <div className="lg:col-span-1 space-y-6">
            {/* Enhanced Profile Card */}
            <motion.div
              className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -2 }}
            >
              <div className={`bg-gradient-to-r ${getRoleGradient()} h-20 relative border-b border-gray-100`}>
                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                  <motion.div
                    className="relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-24 h-24 rounded-full border-4 border-white bg-white shadow-medium overflow-hidden">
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
                      className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-white"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </div>
              </div>

              <div className="pt-16 pb-6 px-6 text-center">
                <motion.h2
                  className="text-xl font-bold text-gray-900 mb-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {user.name}
                </motion.h2>
                <motion.p
                  className="text-gray-600 font-medium text-sm mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {user.designation}
                </motion.p>
                <motion.p
                  className="text-gray-500 text-xs uppercase tracking-wide font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  {user.department}
                </motion.p>

                <div className="mt-6 space-y-3">
                  <motion.div
                    className="flex justify-between items-center text-sm p-2 rounded-lg bg-gray-50"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <span className="text-gray-500">Employee ID</span>
                    <span className="font-mono font-semibold text-gray-700 bg-white px-2 py-1 rounded text-xs">
                      {user.employeeId}
                    </span>
                  </motion.div>
                  <motion.div
                    className="flex justify-between items-center text-sm p-2 rounded-lg bg-gray-50"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <span className="text-gray-500">Status</span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-600 border border-green-100">
                      ● {user.employeeStatus}
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Quick Stats */}
            <motion.div
              className="bg-white rounded-2xl shadow-soft border border-gray-100 p-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center text-sm uppercase tracking-wide">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-3"></div>
                Employment Details
              </h3>

              <div className="space-y-4">
                {[
                  { label: "Join Date", value: user.joinDate, format: "date" },
                  { label: "Zone", value: user.zone },
                  { label: "Reporting To", value: user.reportingManager },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="pb-3 border-b border-gray-50 last:border-b-0 last:pb-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <p className="text-xs text-gray-500 uppercase font-medium tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="font-semibold text-gray-800 text-sm">
                      {item.format === "date" && item.value
                        ? new Date(item.value).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : item.value}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Enhanced Company Info */}
            <motion.div
              className="bg-gradient-to-br from-red-400 to-red-500 rounded-2xl shadow-soft p-6 text-white"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ y: -2 }}
            >
              <h3 className="font-semibold mb-3 flex items-center text-sm">
                <div className="w-1.5 h-1.5 bg-white rounded-full mr-3"></div>
                SkyPlay Technologies
              </h3>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                Leading innovation in entertainment technology with cutting-edge
                solutions.
              </p>
              <motion.div
                className="flex items-center text-gray-300 text-sm mb-2"
                whileHover={{ x: 5 }}
              >
                <span className="mr-2">🌐</span>
                <a
                  href="https://www.skyplay.com"
                  className="hover:text-white underline transition-colors"
                >
                  www.skyplay.com
                </a>
              </motion.div>
              <div className="flex items-center text-gray-300 text-sm">
                <span className="mr-2">📧</span>
                <a
                  href="mailto:info@skyplay.com"
                  className="hover:text-white underline transition-colors"
                >
                  info@skyplay.com
                </a>
              </div>
              <motion.p
                className="text-gray-400 text-xs mt-4 pt-3 border-t border-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Last updated:{" "}
                {new Date().toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </motion.p>
            </motion.div>
          </div>

          {/* Right Details Section - Enhanced */}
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
                    span: 2 
                  },
                  { 
                    label: "Certifications", 
                    value: user.certifications?.join(", "), 
                    span: 2 
                  },
                  { 
                    label: "Specialization", 
                    value: user.specialization 
                  },
                  { 
                    label: "Experience", 
                    value: user.experience 
                  },
                ]}
                delay={0.4}
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Enhanced Info Section Component
function InfoSection({ title, icon, fields, delay = 0 }) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -2 }}
    >
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-gray-900 flex items-center text-sm uppercase tracking-wide">
          <span className="text-lg mr-3">{icon}</span>
          {title}
        </h3>
      </div>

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

// Enhanced Info Field Component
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
      return <span className="text-gray-400 italic">Not specified</span>;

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
          className="text-gray-700 hover:text-red-500 hover:underline font-medium transition-colors"
          whileHover={{ x: 2 }}
        >
          {value}
        </motion.a>
      );
    }

    if (type === "phone") {
      return (
        <motion.a
          href={`tel:${value.replace(/\s/g, "")}`}
          className="text-gray-700 hover:text-red-500 hover:underline font-medium transition-colors"
          whileHover={{ x: 2 }}
        >
          {value}
        </motion.a>
      );
    }

    if (badge) {
      return (
        <motion.span
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-600 border border-green-100"
          whileHover={{ scale: 1.05 }}
        >
          ● {value}
        </motion.span>
      );
    }

    return (
      <span
        className={`font-semibold text-gray-800 ${
          mono ? "font-mono text-sm" : ""
        }`}
      >
        {value}
      </span>
    );
  };

  return (
    <motion.div
      className={span === 2 ? "md:col-span-2" : ""}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
    >
      <p className="text-xs text-gray-500 uppercase font-medium tracking-wider mb-2">
        {label}
      </p>
      <div className="min-h-[24px]">{formatValue()}</div>
    </motion.div>
  );
}